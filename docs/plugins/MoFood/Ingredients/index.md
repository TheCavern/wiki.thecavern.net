---
title: Ingredients
slug: /plugins/mofood/ingredients
description: All MoFood ingredients, where they come from and how to store them.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';

# Ingredients

Ingredients are what you cook with. MoFood has well over a hundred of them, from simple Salt to rare magical fruit. Each one unlocks at a certain mastery level: it's grayed out in menus until you reach that level, and you can't cook with it yet.

<Gallery ids={['SALT', 'TOMATO', 'APPLE', 'BLUEBERRY', 'BASIL', 'RICE', 'CINNAMON', 'ALMOND', 'BROWN_MUSHROOM', 'HAM', 'SALMON', 'CHEESE', 'KETCHUP', 'HOPS', 'FADE_APPLE']} size={32} iconOnly />

## Where do ingredients come from?

| Source | Examples |
|-|-|
| 🌱 Crops in your [garden](/plugins/mofood/gardening) | <Item id="TOMATO" />, <Item id="LETTUCE" />, <Item id="STRAWBERRY" /> |
| 🌳 [Bonsai trees](/plugins/mofood/forestry) | <Item id="APPLE" />, <Item id="CINNAMON" />, <Item id="ALMOND" /> |
| 🍳 The [Condiments Kitchen](/plugins/mofood/cooking/condiments_kitchen) and [Jam Station](/plugins/mofood/cooking/jam_station) | <Item id="BUTTER" />, <Item id="KETCHUP" />, <Item id="APPLE_JAM" /> |
| 🏪 [Shops in the town](/plugins/mofood/town) | <Item id="SALT" />, <Item id="YEAST" />, <Item id="KOJI_MOLD" /> |
| 🎣 [Fishing](/plugins/mofood/fishing) | <Item id="COD" />, <Item id="SALMON" />, <Item id="SALMON_ROE" /> |
| 🐄 Animals and vanilla items | <Item id="MILK_BUCKET" />, <Item id="EGG" />, <Item id="COOKED_BEEF" /> |
| ✨ [Growth Chambers](/plugins/mofood/magical_farming/growth_chamber) | <Item id="FADE_APPLE" />, <Item id="ICE_PAWPAW" /> |

## The Ingredient Pouch

Your **Ingredient Pouch** is a bottomless bag for MoFood ingredients, and cooking pulls straight from it. Open it with `/food` → **Ingredient Pouch**. It's sorted into the same categories as this wiki (Fruits, Vegetables, Dairy Shelf and so on).

| Action | How |
|-|-|
| Deposit one | Left-click the ingredient |
| Deposit all of that ingredient | Shift + left-click |
| Take one out | Right-click |
| Take out a stack (64) | Shift + right-click |
| Deposit everything at once | `/food ingredients deposit` |
| Take out a specific amount | `/food ingredients withdraw <ingredient> <amount>` |

:::note
**Star ingredients** (magical fruit) can't be stored in the pouch, because each star quality is its own item.
:::

## Categories

Pick a category from the sidebar, or jump straight to one:

- [Basic Ingredients](/plugins/mofood/ingredients/basic_ingredients)
- [Vegetables](/plugins/mofood/ingredients/vegetables)
- [Fruits](/plugins/mofood/ingredients/fruits)
- [Berries](/plugins/mofood/ingredients/berries)
- [Herbs](/plugins/mofood/ingredients/herb)
- [Grains](/plugins/mofood/ingredients/grains)
- [Spices](/plugins/mofood/ingredients/spices)
- [Nuts](/plugins/mofood/ingredients/nuts)
- [Mushrooms](/plugins/mofood/ingredients/mushroom)
- [Meat](/plugins/mofood/ingredients/meat)
- [Fish](/plugins/mofood/ingredients/fish)
- [Dairy](/plugins/mofood/ingredients/dairy)
- [Sauces](/plugins/mofood/ingredients/sauces)
- [Brewing Ingredients](/plugins/mofood/ingredients/brewing_ingredients)
- [Star Ingredients](/plugins/mofood/ingredients/special_ingredients)
