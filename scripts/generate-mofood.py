"""Generates the MoFood wiki data from the MoFood plugin and the Nexo resource pack.

It writes:
  - static/img/mofood/**                       item textures copied from the Nexo pack
  - src/components/MoFood/items.json           item id -> name/icon map used by <Item />
  - docs/plugins/MoFood/_generated/*.mdx       table partials imported by the MoFood pages
  - docs/plugins/MoFood/Cooking/<kitchen>.md   one page per kitchen

Usage (needs Python 3.9+ and PyYAML: pip install pyyaml):

  python scripts/generate-mofood.py --mofood <path to MoFood repo> --nexo <path to CavernCore/libs/Nexo>

The paths can also be set with the MOFOOD_DIR and NEXO_DIR environment variables.
Hand-written pages are never touched, only the files listed above.
"""
import argparse, os, re, json, shutil, glob, yaml

_ap = argparse.ArgumentParser(description="Generate MoFood wiki data from the plugin configs.")
_ap.add_argument("--mofood", default=os.environ.get("MOFOOD_DIR"), help="Path to the MoFood plugin repository")
_ap.add_argument("--nexo", default=os.environ.get("NEXO_DIR"), help="Path to the Nexo folder (CavernCore/libs/Nexo)")
_args = _ap.parse_args()
if not _args.mofood or not _args.nexo:
    _ap.error("both --mofood and --nexo are required (or set MOFOOD_DIR and NEXO_DIR)")

RES = os.path.join(_args.mofood, "src/main/resources")
TEX = os.path.join(_args.nexo, "pack/assets/mofood/textures")
WIKI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for _p in (RES, TEX):
    if not os.path.isdir(_p):
        _ap.error(f"folder not found: {_p}")
IMG_OUT = os.path.join(WIKI, "static/img/mofood")
GEN = os.path.join(WIKI, "docs/plugins/MoFood/_generated")
COMP = os.path.join(WIKI, "src/components/MoFood")


def load(path):
    with open(path, encoding="utf-8") as f:
        return yaml.safe_load(f)


def entries(folder):
    """Yield (ID, data, relpath) for every enabled-looking entry in a config folder."""
    for p in sorted(glob.glob(os.path.join(RES, folder, "**", "*.yml"), recursive=True)):
        base = os.path.basename(p)
        if base.startswith("example"):
            continue
        d = load(p)
        if not isinstance(d, dict):
            continue
        rel = os.path.relpath(p, os.path.join(RES, folder)).replace(os.sep, "/")
        for k, v in d.items():
            if isinstance(v, dict):
                yield k, v, rel


def strip_colors(s):
    if s is None:
        return ""
    s = re.sub(r"<[^>]*>", "", s)
    s = re.sub(r"&[0-9a-fk-orA-FK-OR]", "", s)
    s = re.sub(r"§[0-9a-fk-or]", "", s)
    return s.strip()


def title(id_):
    small = {"Of", "And", "The", "A"}
    words = id_.lower().split("_")
    out = []
    for i, w in enumerate(words):
        t = w.capitalize()
        if i > 0 and t in small:
            t = t.lower()
        out.append(t)
    s = " ".join(out)
    return s.replace("Bbq", "BBQ").replace("Blt", "BLT")


def roman(n):
    vals = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"), (50, "L"),
            (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
    r = ""
    for v, s in vals:
        while n >= v:
            r += s
            n -= v
    return r


def fmt(n):
    if isinstance(n, float) and n.is_integer():
        n = int(n)
    if isinstance(n, int):
        return f"{n:,}"
    return f"{n:,.2f}".rstrip("0").rstrip(".")


def dur(sec):
    sec = int(sec)
    h, m, s = sec // 3600, (sec % 3600) // 60, sec % 60
    parts = []
    if h:
        parts.append(f"{h}h")
    if m:
        parts.append(f"{m}m")
    if s or not parts:
        parts.append(f"{s}s")
    return " ".join(parts)


MASTERY_NAME = {"FARMING": "Gardening", "GARDENING": "Gardening", "FORESTRY": "Forestry", "FORAGING": "Forestry",
                "COOKING": "Cooking", "BREWING": "Brewing", "FISHING": "Fishing", "RANCHING": "Ranching"}
SEASON_EMOJI = {"SPRING": "🌸 Spring", "SUMMER": "☀️ Summer", "AUTUMN": "🍂 Autumn", "WINTER": "❄️ Winter"}
SEASON_ORDER = ["SPRING", "SUMMER", "AUTUMN", "WINTER"]

# ---------------------------------------------------------------- textures
if os.path.isdir(IMG_OUT):
    shutil.rmtree(IMG_OUT)
shutil.copytree(TEX, IMG_OUT)
tex_index = {}
for p in glob.glob(os.path.join(IMG_OUT, "**", "*.png"), recursive=True):
    rel = os.path.relpath(p, IMG_OUT).replace(os.sep, "/")
    key = os.path.splitext(os.path.basename(p))[0]
    tex_index.setdefault(key, []).append(rel)


def find_tex(id_, prefer=None):
    cands = tex_index.get(id_.lower(), [])
    if not cands:
        return None
    if prefer:
        for c in cands:
            if c.startswith(prefer):
                return c
    return cands[0]


ITEMS = {}


def reg(id_, name, icon=None, color=None):
    if id_ in ITEMS and ITEMS[id_].get("icon") and not icon:
        return
    ITEMS[id_] = {"name": name}
    if icon:
        ITEMS[id_]["icon"] = icon
    if color:
        ITEMS[id_]["color"] = color


# ---------------------------------------------------------------- load data
ingredient_types = {k: v for k, v, _ in entries("items/ingredient-types")}
ingredients = {}
for k, v, rel in entries("items/ingredients"):
    if not v.get("enabled", True):
        continue
    types = v.get("ingredient-type") or []
    if isinstance(types, str):
        types = [types]
    req = v.get("requirements") or {}
    ingredients[k] = {
        "name": strip_colors(v["item"].get("name")) or title(k),
        "material": v["item"].get("material"),
        "types": types,
        "mastery": MASTERY_NAME.get(req.get("mastery"), title(str(req.get("mastery", "")))),
        "level": req.get("level-required", 1),
        "folder": rel.split("/")[0],
    }
    reg(k, ingredients[k]["name"], find_tex(k, "ingredients/"))

crops = {}
for k, v, _ in entries("items/crops"):
    if not v.get("enabled", True):
        continue
    req = v.get("requirements") or {}
    drop = v.get("drop") or []
    drop_id = list(drop[0].keys())[0] if drop else None
    crops[k] = {
        "name": strip_colors(v["seed"].get("name")) or title(k),
        "level": req.get("level-required", 1),
        "permission": req.get("permission"),
        "seasons": v["seed"].get("season") or [],
        "xp": v.get("experience-on-harvest", 0),
        "soil": v["plant"].get("soil"),
        "source": v["plant"].get("source"),
        "crop_type": v["plant"].get("crop-type"),
        "drop": drop_id,
    }
    reg(k, crops[k]["name"].replace(" seeds", " Seeds").replace(" seed", " Seed"), find_tex(k, "seeds/"))

growth = {}
for k, v, _ in entries("items/growth-plants"):
    if not v.get("enabled", True):
        continue
    req = v.get("requirements") or {}
    drop = v.get("drop") or []
    growth[k] = {
        "name": strip_colors(v["seed"].get("name")),
        "level": req.get("level-required", 1),
        "permission": req.get("permission"),
        "time": v["plant"].get("growth-time", 0),
        "drop": list(drop[0].keys())[0] if drop else None,
    }
    reg(k, growth[k]["name"].replace(" seed", " Seed"), find_tex(growth[k]["drop"] or k, "ingredients/star"))

trees = {}
for k, v, _ in entries("items/trees"):
    if not v.get("enabled", True):
        continue
    req = v.get("requirements") or {}
    drop = (v.get("harvest") or {}).get("drop")
    lvl = req.get("level-required")
    if lvl is None:
        lvl = 1
    trees[k] = {"name": strip_colors(v["item"].get("name")), "level": lvl, "drop": drop,
                "skill_tree": v.get("enable-skill-tree", False)}
    reg(k, trees[k]["name"], find_tex(drop, "ingredients/") if drop else None)

kitchens = {}
for k, v, _ in entries("items/kitchens"):
    kitchens[k] = {
        "name": v.get("kitchen_name") or strip_colors(v["kitchen-item"].get("name")),
        "enabled": v.get("enabled", True),
        "level": (v.get("requirements") or {}).get("level-required", 1),
        "boostable": v.get("can-have-boosted-recipes", False),
        "type": v.get("kitchen-type"),
        "quests": v.get("can-appear-in-quests"),
        "deliveries": v.get("can-appear-in-deliveries"),
    }
    reg(k, kitchens[k]["name"], find_tex(k, "kitchens/"))

consumables = {}
for k, v, rel in entries("items/consumables"):
    if not v.get("enabled", True):
        continue
    item = v.get("item") or {}
    out_id = item.get("ID") or k  # condiments/jams produce an ingredient
    kitchen = (v.get("craft-info") or {}).get("kitchen")
    recipe = v.get("recipe") or {}
    req = v.get("requirements") or {}
    oc = v.get("on-consume") or {}
    explicit = req.get("level-requirement") or req.get("level-required")
    consumables[k] = {
        "out": out_id,
        "name": strip_colors(item.get("name")) if item.get("name") else None,
        "kitchen": kitchen,
        "output": (v.get("craft-info") or {}).get("output", 1),
        "recipe": recipe,
        "explicit_level": explicit,
        "nutrition": oc.get("nutrition"),
        "saturation": oc.get("saturation"),
        "event": v.get("event"),
        "boostable": v.get("boostable", False),
        "folder": rel.split("/")[0],
    }
    if out_id == k:
        reg(k, consumables[k]["name"] or title(k), find_tex(k, "consumables/"))

alcohol = {}
for k, v, _ in entries("items/alcohol"):
    if not v.get("enabled", True):
        continue
    req = v.get("requirements") or {}
    alcohol[k] = {
        "name": strip_colors(v["item"].get("name")),
        "color": v["item"].get("color") or "#C8A165",
        "level": req.get("level", 1),
        "intox": v.get("intoxication-increase"),
        "interval": v.get("aging-interval"),
        "effects": v.get("aging-effects") or {},
    }
    reg(k, alcohol[k]["name"], None, alcohol[k]["color"])

# misc icons
for size in ["mini", "small", "medium", "large", "gigantic"]:
    reg(f"{size.upper()}_NOM_POUCH", f"{size.capitalize()} Nom Pouch", find_tex(f"{size}_nom_pouch"))
for r in ["COMMON", "UNCOMMON", "RARE", "EPIC", "LEGENDARY", "MYTHIC", "DIVINE"]:
    reg(f"{r}_BONSAI", f"Unidentified {r.capitalize()} Bonsai", find_tex(f"{r.lower()}_unidentified_bonsai"))
reg("QUEST_REROLL", "Quest Reroll Token", find_tex("quest_reroll"))
reg("BOOSTED_REROLL", "Boosted Consumable Reroll", find_tex("boosted_consumable_reroll"))
reg("DELIVERY_BELL", "Delivery Bell", find_tex("delivery_bell"))
for f in tex_index:
    if f.endswith(("_skill", "_bountiful", "_double_harvest", "_money_tree", "_seasonal_synergy")):
        rarity, rest = f.split("_", 1)
        reg(f"TOME_{f.upper()}", f"{rarity.capitalize()} {title(rest)} Tome", tex_index[f][0])

# vanilla-ish names for things referenced in recipes but not ingredients
for extra in ["CHARCOAL", "BEER"]:
    if extra not in ITEMS:
        reg(extra, title(extra))


def ing_level(i):
    if i in ingredients:
        return ingredients[i]["level"]
    return 1


for k, c in consumables.items():
    kl = kitchens.get(c["kitchen"], {}).get("level", 1)
    computed = max([kl] + [ing_level(i) for i in c["recipe"]])
    c["level"] = c["explicit_level"] or computed
    c["xp"] = len(c["recipe"]) * 2 + c["level"]

# ---------------------------------------------------------------- sources for ingredients
sources = {i: [] for i in ingredients}


def add_src(i, s):
    if i in sources and s not in sources[i]:
        sources[i].append(s)


for cid, c in crops.items():
    if c["drop"] and not c["permission"]:
        add_src(c["drop"], f'Grown from <Item id="{cid}" />')
for gid, g in growth.items():
    if g["drop"] and not g["permission"]:
        add_src(g["drop"], f'Grown in a [Growth Chamber](/plugins/mofood/magical_farming/growth_chamber) from <Item id="{gid}" />')
for tid, t in trees.items():
    if t["drop"]:
        add_src(t["drop"], f'Harvested from a <Item id="{tid}" /> bonsai')
for k, c in consumables.items():
    if c["out"] != k or c["out"] in ingredients:
        if c["out"] in ingredients:
            kname = kitchens.get(c["kitchen"], {}).get("name", title(c["kitchen"] or ""))
            add_src(c["out"], f'Made in the {kname}')
shops = {k: v for k, v, _ in entries("shops")}
shop_names = {"BASIC_INGREDIENTS": "[Ingredient Shop](/plugins/mofood/town#ingredient-shop)",
              "HOMEBREW_SHOP": "[Homebrew Master](/plugins/mofood/town#homebrew-master)"}
for sid, s in shops.items():
    if sid not in shop_names:
        continue
    for it in (s.get("items") or {}).values():
        if it.get("id") in ingredients:
            add_src(it["id"], f'Bought from the {shop_names[sid]} for {fmt(it["cost"])} {"Nom" if it["cost"] == 1 else "Noms"}')
mb = {}
for name in ["fermenter", "distiller", "brewing_vat"]:
    mb[name] = load(os.path.join(RES, "multiblocks", name + ".yml"))[name.upper()]
for r in mb["fermenter"]["recipes"]:
    add_src(r["output"], "Made in the [Fermenter](/plugins/mofood/brewing#fermenter)")
manual = {
    "SALMON_ROE": "1 in 3 chance to fish up 4 extra when you catch a Salmon",
    "MILK_BUCKET": "Milk a cow with an empty bucket from the [Ingredient Shop](/plugins/mofood/town#ingredient-shop)",
    "BONE_MARROW": "1 in 3 chance to drop when you kill a cow or pig",
    "WATER_BUCKET": "A regular Minecraft water bucket",
    "SPRING_FESTIVAL_BLOSSOM": "Grown from Spring Festival Blossom Seeds during the [Spring Festival](/plugins/mofood/events)",
}
for i, s in manual.items():
    add_src(i, s)
for i, d in ingredients.items():
    if not sources[i] and d["material"] and d["material"] != "PLAYER_HEAD" and d["material"] == i:
        add_src(i, "A regular Minecraft item")
    if not sources[i]:
        add_src(i, "Special item. Look it up in the in-game catalogue (`/food` → Catalogue)")

# ---------------------------------------------------------------- writers
os.makedirs(GEN, exist_ok=True)
for f in glob.glob(os.path.join(GEN, "*.mdx")):
    os.remove(f)

IMPORT = "import Item from '@site/src/components/MoFood/Item';\n\n"
HEADER = "{/* Auto-generated by scripts/generate-mofood.py from the MoFood plugin configs. Do not edit by hand. */}\n"


def write(name, body):
    with open(os.path.join(GEN, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(HEADER + IMPORT + body.strip() + "\n")


def recipe_cell(recipe):
    return "<br/>".join(f'<Item id="{i}" amount={{{amt}}} />' for i, amt in recipe.items())


def seasons_cell(seasons):
    if set(seasons) >= set(SEASON_ORDER):
        return "🌍 All year"
    return "<br/>".join(SEASON_EMOJI[s] for s in SEASON_ORDER if s in seasons)


SOIL = {"FARMLAND": "Farmland", "SAND": "Sand", "DIRT": "Dirt"}

# crops
rows = ["| Seed | Gardening Lvl | Seasons | Harvest | XP per harvest | Planted on |", "|-|-|-|-|-|-|"]
for cid, c in sorted(crops.items(), key=lambda x: (x[1]["level"], x[1]["name"])):
    if c["permission"]:
        continue
    soil = SOIL.get(c["soil"], title(c["soil"] or ""))
    if c["crop_type"] == "SUGAR_CANE":
        soil += " (next to water, grows tall like sugar cane)"
    rows.append(f'| <Item id="{cid}" /> | {c["level"]} | {seasons_cell(c["seasons"])} | <Item id="{c["drop"]}" /> | {c["xp"]} | {soil} |')
write("crops.mdx", "\n".join(rows))

# seasonal crops by season
sec = []
for s in SEASON_ORDER:
    names = [f'<Item id="{cid}" />' for cid, c in sorted(crops.items(), key=lambda x: x[1]["level"])
             if s in c["seasons"] and not c["permission"]]
    sec.append(f"| {SEASON_EMOJI[s]} | {' '.join(names)} |")
write("crops_by_season.mdx", "| Season | Crops that grow |\n|-|-|\n" + "\n".join(sec))

# growth plants
rows = ["| Seed | Grows into | Growth time | Gardening Lvl to plant | Price at the Growth Shop |", "|-|-|-|-|-|"]
gshop = {it["id"]: it for it in shops["GROWTH_SHOP"]["items"].values()}
for gid, g in sorted(growth.items(), key=lambda x: (gshop.get(x[0], {}).get("level-requirement", 999), x[0])):
    if g["permission"]:
        continue
    price = gshop.get(gid)
    p = f'{fmt(price["cost"])} Noms (Lvl {price["level-requirement"]})' if price else "—"
    rows.append(f'| <Item id="{gid}" /> | <Item id="{g["drop"]}" /> | {dur(g["time"])} | {g["level"]} | {p} |')
write("growth_plants.mdx", "\n".join(rows))

# trees
rows = ["| Bonsai | Drops | Forestry Lvl | Base growth time |", "|-|-|-|-|"]
for tid, t in sorted(trees.items(), key=lambda x: (x[1]["level"], x[1]["name"])):
    lvl = ingredients.get(t["drop"], {}).get("level", 1)
    rows.append(f'| <Item id="{tid}" /> | <Item id="{t["drop"]}" /> | {t["level"]} | ~{dur(lvl * 150)} |')
write("trees.mdx", "\n".join(rows))

# kitchens overview
rows = ["| Kitchen | Cooking Lvl | Recipes | Boosted recipes? |", "|-|-|-|-|"]
kitchen_pages = {}
for kid, k in sorted(kitchens.items(), key=lambda x: (x[1]["level"], x[1]["name"])):
    if not k["enabled"] or k["type"] == "EVENT":
        continue
    recs = [c for c in consumables.values() if c["kitchen"] == kid and not c["event"]]
    if not recs:
        continue
    slug = kid.lower()
    kitchen_pages[kid] = slug
    rows.append(f'| <Item id="{kid}" /> [{k["name"]}](/plugins/mofood/cooking/{slug}) | {k["level"]} | {len(recs)} | {"✅" if k["boostable"] else "—"} |')
write("kitchens.mdx", "\n".join(rows))

# per-kitchen recipes
for kid, slug in kitchen_pages.items():
    recs = sorted([(cid, c) for cid, c in consumables.items() if c["kitchen"] == kid and not c["event"]],
                  key=lambda x: (x[1]["level"], x[0]))
    is_ing = all(c["out"] in ingredients for _, c in recs)
    if is_ing:
        rows = ["| Makes | Cooking Lvl | Ingredients | Cooking XP |", "|-|-|-|-|"]
        for cid, c in recs:
            out = f'<Item id="{c["out"]}" amount={{{c["output"]}}} />'
            rows.append(f'| {out} | {c["level"]} | {recipe_cell(c["recipe"])} | {c["xp"]} |')
    else:
        rows = ["| Dish | Cooking Lvl | Ingredients | Hunger 🍗 | Cooking XP |", "|-|-|-|-|-|"]
        for cid, c in recs:
            hunger = f'{fmt(c["nutrition"] / 2)}' if c["nutrition"] else "—"
            rows.append(f'| <Item id="{c["out"]}" /> | {c["level"]} | {recipe_cell(c["recipe"])} | {hunger} | {c["xp"]} |')
    write(f"kitchen_{slug}.mdx", "\n".join(rows))

# per-kitchen wrapper pages (hand-written blurbs + generated table)
BLURB = {
    "STANDARD_KITCHEN": "Your very first kitchen. It covers everyday food like sandwiches, burgers and a couple of drinks, and most of it only needs basic crops and a few shop ingredients.",
    "CONDIMENTS_KITCHEN": "The Condiments Kitchen doesn't make meals. It makes the sauces, spreads and basics that other recipes need, like butter, ketchup and flour. If a recipe asks for something you can't grow, check here first.",
    "SALAD_BAR": "Fresh, simple and great for levelling early on. Salads mostly use vegetables and herbs straight from your garden.",
    "JAM_STATION": "Turns fruit and berries into jams, preserves and marmalade, which you'll need for sandwiches and desserts.",
    "BAKERY": "Pies, muffins, cakes and cookies. The Bakery has the most recipes of any kitchen, and leans on flour, butter, sugar and eggs, so stock up on those.",
    "CANDY_MACHINE": "Gummy bears, lollipops and other sweets. Lots of sugar, and a few of them need gelatin and corn syrup.",
    "SOUP_KITCHEN": "Warm soups and stews that use a lot of vegetables in one go, which makes them handy for clearing out a full pouch.",
    "COFFEE_STATION": "Lattes, cold brews and frappés. Almost everything here needs coffee grounds, which start as coffee beans from a Coffee Tree bonsai, plus plenty of milk and sugar.",
    "SNACKBAR": "Fries, popcorn, nachos and other snacks.",
    "ICE_CREAM_MAKER": "Sundaes, slushes and banana splits. Bring lots of sugar, milk and heavy cream.",
    "PIZZA_OVEN": "Nearly every pizza starts with pizza dough and tomato sauce. Pizzas are high-level, so they give a lot of XP.",
    "SUSHI_BAR": "A small, high-level kitchen that needs fish from [Fishing](/plugins/mofood/fishing), rice and wasabi paste.",
    "TEA_POT": "The last kitchen to unlock. Teas need tea leaves from the Camellia Sinensis crop, which unlocks late in Gardening.",
}
pos = 1
for kid, slug in sorted(kitchen_pages.items(), key=lambda x: (kitchens[x[0]]["level"], kitchens[x[0]]["name"])):
    k = kitchens[kid]
    page = f"""---
title: {k["name"]}
slug: /plugins/mofood/cooking/{slug}
sidebar_position: {pos}
description: Every recipe in the MoFood {k["name"]}.
---

import Item from '@site/src/components/MoFood/Item';
import Recipes from '../_generated/kitchen_{slug}.mdx';

# <Item id="{kid}" iconOnly size={{40}} /> {k["name"]}

**Unlocks at:** Cooking level {k["level"]}

{BLURB.get(kid, "")}

{"Recipes in this kitchen can be picked as the **boosted recipe** for double XP." if k["boostable"] else "Recipes here can't be the boosted recipe."}

<Recipes />
"""
    pos += 1
    with open(os.path.join(WIKI, "docs/plugins/MoFood/Cooking", f"{slug}.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write(page)

# event recipes
ev = [(cid, c) for cid, c in consumables.items() if c["event"]]
if ev:
    rows = ["| Dish | Event | Ingredients | Hunger 🍗 |", "|-|-|-|-|"]
    for cid, c in ev:
        e = c["event"] if isinstance(c["event"], str) else (c["event"].get("type") or c["event"].get("id") or "Event")
        hunger = fmt(c["nutrition"] / 2) if c["nutrition"] else "—"
        rows.append(f'| <Item id="{c["out"]}" /> | {title(str(e))} | {recipe_cell(c["recipe"])} | {hunger} |')
    write("event_recipes.mdx", "\n".join(rows))

# ingredients per category (folder)
TYPE_PAGES = {}
for i, d in ingredients.items():
    TYPE_PAGES.setdefault(d["folder"], []).append(i)
for folder, ids in TYPE_PAGES.items():
    rows = ["| Ingredient | Unlocks at | How to get it |", "|-|-|-|"]
    for i in sorted(ids, key=lambda x: (ingredients[x]["level"], ingredients[x]["name"])):
        d = ingredients[i]
        rows.append(f'| <Item id="{i}" /> | {d["mastery"]} {d["level"]} | {"<br/>".join(sources[i])} |')
    write(f"ingredients_{folder}.mdx", "\n".join(rows))

# ingredient shop
rows = ["| Item | Price | Unlocks at |", "|-|-|-|"]
for it in shops["BASIC_INGREDIENTS"]["items"].values():
    rows.append(f'| <Item id="{it["id"]}" /> | {fmt(it["cost"])} Noms | Cooking {it["level-requirement"]} |')
rows.append('| Empty Bucket | 3 Noms | Cooking 1 |')
write("shop_ingredients.mdx", "\n".join(rows))
rows = ["| Item | Price | Unlocks at |", "|-|-|-|"]
for it in shops["HOMEBREW_SHOP"]["items"].values():
    rows.append(f'| <Item id="{it["id"]}" /> | {fmt(it["cost"])} Noms | Brewing {it["level-requirement"]} |')
write("shop_homebrew.mdx", "\n".join(rows))
rows = ["| Item | Price | Unlocks at | Daily limit |", "|-|-|-|-|"]
for it in shops["GROWTH_SHOP"]["items"].values():
    iid = it["id"] if it["id"] != "CHAMBER" else None
    name = f'<Item id="{iid}" />' if iid else "Growth Chamber"
    rows.append(f'| {name} | {fmt(it["cost"])} Noms | Gardening {it["level-requirement"]} | {it.get("purchase-limit") or "—"} |')
write("shop_growth.mdx", "\n".join(rows))
rows = ["| Item | Price | Unlocks at | Chance to be in stock | Daily limit |", "|-|-|-|-|-|"]
for it in shops["TRAVELLING_MERCHANT"]["items"].values():
    iid = it["id"]
    name = f'<Item id="{iid}" />' if iid in ITEMS else strip_colors(it.get("display_name")) or title(iid)
    rows.append(f'| {name} | {fmt(it["cost"])} Noms | {title(it["mastery-type"])} {it["level-requirement"]} | {it.get("percentage", 100)}% | {it.get("purchase-limit") or "—"} |')
write("shop_merchant.mdx", "\n".join(rows))
rows = ["| Booster | Price | Unlocks at | Also costs | Effect |", "|-|-|-|-|-|"]
for bid, it in shops["BOOSTER_SHOP"]["items"].items():
    cost = "<br/>".join(f'<Item id="{r["ID"]}" amount={{{r["Amount"]}}} /> {"★" * r["Stars"]}' for r in it["ingredients-required"])
    eff = "<br/>".join(f'{title(e["effect_id"]).replace("Increase Damage", "Strength").replace("Fast Digging", "Haste")} {roman(e["level"])} ({dur(e["time-in-seconds"])})' for e in it["effects"])
    rows.append(f'| {title(bid)} | {fmt(it["cost"])} Noms | Gardening {it["level-requirement"]} | {cost} | {eff} |')
write("shop_booster.mdx", "\n".join(rows))
rows = ["| Item | Price | Unlocks at | Limit |", "|-|-|-|-|"]
for iid, it in shops["QUEST_SHOP"]["items"].items():
    rows.append(f'| {title(iid)} | {fmt(it["cost"])} Quest Points | {title(it["mastery-type"])} {it["level-requirement"]} | {it.get("purchase-limit") or "—"} |')
write("shop_quest.mdx", "\n".join(rows))

# brewing: alcohol
EFF = {"DAMAGE_RESISTANCE": "Resistance", "INCREASE_DAMAGE": "Strength", "FAST_DIGGING": "Haste"}


def eff_name(t):
    return EFF.get(t, title(t))


rows = ["| Drink | Brewing Lvl | Made in | Ingredients | Time per ageing stage | Intoxication |", "|-|-|-|-|-|-|"]
made = {}
for r in mb["fermenter"]["recipes"]:
    made[r["output"]] = ("[Fermenter](/plugins/mofood/brewing#fermenter)", r["input"], r)
for r in mb["distiller"]["recipes"]:
    made[r["output"]] = ("[Distiller](/plugins/mofood/brewing#distiller)", r["input"], r)
for r in mb["brewing_vat"]["recipes"]:
    out = list(r["output"].keys())[0]
    made[out] = ("[Brewing Vat](/plugins/mofood/brewing#brewing-vat)", r["input"], r)
for aid, a in sorted(alcohol.items(), key=lambda x: x[1]["level"]):
    where, inp, _ = made.get(aid, ("—", {}, None))
    rows.append(f'| <Item id="{aid}" /> | {a["level"]} | {where} | {recipe_cell(inp)} | {dur(a["interval"])} | +{a["intox"]} |')
write("drinks.mdx", "\n".join(rows))

rows = ["| Drink | Stage 3 | Stage 6 | Stage 9 | Stage 12 | Stage 15 |", "|-|-|-|-|-|-|"]
for aid, a in sorted(alcohol.items(), key=lambda x: x[1]["level"]):
    cells = []
    for st in ["3", "6", "9", "12", "15"]:
        e = a["effects"].get(st) or a["effects"].get(int(st))
        if not e:
            cells.append("—")
            continue
        txt = f'{eff_name(e["type"])} {roman(e["strength"])} ({dur(e["duration"])})'
        for ae in e.get("additional_effects") or []:
            txt += f'<br/>+ {eff_name(ae["type"])} {roman(ae["strength"])} ({dur(ae["duration"])})'
        cells.append(txt)
    rows.append(f'| <Item id="{aid}" /> | ' + " | ".join(cells) + " |")
write("drink_effects.mdx", "\n".join(rows))


def station_rows(recipes, extra_cols):
    rows = []
    for r in sorted(recipes, key=lambda r: r["requirements"]["level"]):
        out = r["output"] if isinstance(r["output"], str) else list(r["output"].keys())[0]
        vals = [f'<Item id="{out}" />', str(r["requirements"]["level"]), recipe_cell(r["input"])]
        for col, key in extra_cols:
            v = r.get(key)
            vals.append(dur(v) if key == "time_required" else (str(v) if v is not None else "—"))
        rows.append("| " + " | ".join(vals) + " |")
    return rows


write("fermenter.mdx", "\n".join(["| Makes | Brewing Lvl | Ingredients | Water | Time |", "|-|-|-|-|-|"] +
                                  station_rows(mb["fermenter"]["recipes"], [("Water", "water_required"), ("Time", "time_required")])))
write("distiller.mdx", "\n".join(["| Makes | Brewing Lvl | Ingredients | Water | Fuel | Time |", "|-|-|-|-|-|-|"] +
                                  station_rows(mb["distiller"]["recipes"], [("Water", "water_required"), ("Fuel", "fuel_required"), ("Time", "time_required")])))
write("brewing_vat.mdx", "\n".join(["| Makes | Brewing Lvl | Ingredients | Water levels |", "|-|-|-|-|"] +
                                    station_rows(mb["brewing_vat"]["recipes"], [("Water", "water_required")])))
fuel = mb["distiller"]["fuel"]["fuel_types"]
water = mb["distiller"]["water"]["water_types"]
write("distiller_fuel.mdx", "| Fuel item | Fuel added |\n|-|-|\n" + "\n".join(f"| {title(k)} | {v} |" for k, v in fuel.items()) +
      "\n\n| Water item | Water added |\n|-|-|\n" + "\n".join(f"| {title(k).replace('Potion', 'Water Bottle')} | {v} |" for k, v in water.items()))

# ---------------------------------------------------------------- farming tool
tools_dir = os.path.join(RES, "tools")
up = load(os.path.join(tools_dir, "upgrades.yml"))
rows = ["| Tier | Tool level needed | Noms per upgrade | Quest Points per upgrade | Boost per upgrade |", "|-|-|-|-|-|"]
for tier, t in up["tiers"].items():
    rows.append(f'| {title(tier)} | {t["requirements"][0]["min"]} | {fmt(t["nom-cost"])} | {fmt(t["quest-point-cost"])} | +{t["boost-per-level"] * 100:.1f}% |')
write("tool_tiers.mdx", "\n".join(rows))

CUR = {"NOMS": "Noms", "BONSAI": "Bonsai", "HOE_EXP": "Tool XP", "DROPS": "Crop drops", "MONEY": "Money"}
ench = []
for p in sorted(glob.glob(os.path.join(tools_dir, "enchants", "*.yml"))):
    e = load(p)["enchant"]
    if not e.get("enabled", True):
        continue
    ench.append(e)
ench.sort(key=lambda e: (e["requirements"][0]["min"], e["ui"]["display-name"]))
parts = []
for e in ench:
    name = e["ui"]["display-name"]
    desc = " ".join(strip_colors(x) for x in e["ui"]["description"])
    pur = e["purchase"]
    pur_txt = f'{fmt(pur["amount"])} {"Quest Points" if pur["type"] == "QUESTPOINTS" else "Noms"}'
    costs = "<br/>".join(f'<Item id="{c["ingredient"]}" amount={{{c["amount"]}}} /> {"★" * c["star"]}' for c in e.get("costs", []))
    cur = e.get("currency-type")
    cur = cur if isinstance(cur, list) else [cur]
    pres = e.get("prestige") or {}
    parts.append(f"""### {name}

{desc}

| Max level | Unlocks at tool level | Unlock cost | Star ingredients per level | Helps with |
|-|-|-|-|-|
| {e.get("max-level", 1)} | {e["requirements"][0]["min"]} | {pur_txt} | {costs} | {", ".join(CUR.get(c, title(str(c))) for c in cur)} |

Once maxed, it can be prestiged up to **{pres.get("max", 0)} times** (first prestige costs {fmt(pres.get("cost", {}).get("quest-points", 0))} Quest Points and {fmt(pres.get("cost", {}).get("noms", 0))} Noms, getting pricier each time).
""")
write("enchants.mdx", "\n".join(parts))

aff = load(os.path.join(tools_dir, "tool_affixes.yml"))["tool-affixes"]
weights = aff["rarity-weights"]
tot = sum(weights.values())
rows = ["| Rarity | Roll chance | Noms bonus | Global XP bonus | Crop drop bonus |", "|-|-|-|-|-|"]
for r, w in weights.items():
    rg = aff["ranges"]
    rows.append(f'| {title(r)} | {w / tot * 100:.2f}% | +{fmt(rg["NOMS"][r][0])}–{fmt(rg["NOMS"][r][1])}% | +{fmt(rg["GLOBAL_XP"][r][0])}–{fmt(rg["GLOBAL_XP"][r][1])}% | +{fmt(rg["CROP_DROPS"][r][0])}–{fmt(rg["CROP_DROPS"][r][1])}% |')
write("affixes.mdx", "\n".join(rows))

titles = load(os.path.join(tools_dir, "tool_titles.yml"))["titles"]
STAT = {"QUEST_COMPLETIONS": "quests completed", "MYTHICS_FOUND": "Mythic bonsai found", "DIVINES_FOUND": "Divine bonsai found",
        "NOMS": "Noms", "QUEST_POINTS": "Quest Points", "PLANT_RATING": "plant rating"}


def crit_text(c):
    if c.get("description"):
        return strip_colors(c["description"])
    t = c["type"]
    m = c.get("min")
    if t == "TOOL_LEVEL":
        return f"Tool level {fmt(m)}"
    if t == "MASTERY_LEVEL":
        return f'{title(c["mastery"])} level {fmt(m)}'
    if t in ("TREE_MILESTONES", "CROP_MILESTONES", "CONSUMABLE_MILESTONES", "TOTAL_MILESTONES"):
        return f'{fmt(m)} {t.split("_")[0].lower().replace("total", "total")} milestones'
    if t == "PLAYER_STAT":
        return f'{fmt(m)} {STAT.get(c["stat"], title(c["stat"]).lower())}'
    if t == "PERMISSION":
        return "Special reward"
    if t == "TRACKER":
        return f'{fmt(m)} {title(c.get("tracker", "")).lower()}'
    return title(t)


rows = ["| Title | Tool | How to unlock |", "|-|-|-|"]
for tid, t in sorted(titles.items(), key=lambda x: min([c.get("min") or 0 for c in x[1]["criteria"] if c["type"] == "TOOL_LEVEL"] or [0])):
    if not t.get("enabled", True):
        continue
    joiner = " **or** " if t.get("unlock-mode") == "ANY" else "<br/>"
    tools_ = " & ".join(x.capitalize() for x in t["tool-types"])
    rows.append(f'| {strip_colors(t["display-name"])} | {tools_} | {joiner.join(crit_text(c) for c in t["criteria"])} |')
write("titles.mdx", "\n".join(rows))

# ---------------------------------------------------------------- component data
os.makedirs(COMP, exist_ok=True)
with open(os.path.join(COMP, "items.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(dict(sorted(ITEMS.items())), f, indent=1, ensure_ascii=False)

# report
missing = sorted(i for i, v in ITEMS.items() if "icon" not in v and "color" not in v)
print("items:", len(ITEMS), "no icon:", missing)
print("generated:", sorted(os.listdir(GEN)))
print("kitchen pages:", kitchen_pages)
