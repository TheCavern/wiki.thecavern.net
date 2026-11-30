---
title: Bonsai
slug: /plugins/mofood/forestry/bonsai
description: Bonsai rarities, stats, compost, skill tomes and management.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';

# Bonsai

<Gallery ids={['COMMON_BONSAI', 'UNCOMMON_BONSAI', 'RARE_BONSAI', 'EPIC_BONSAI', 'LEGENDARY_BONSAI', 'MYTHIC_BONSAI', 'DIVINE_BONSAI']} size={40} iconOnly />

Bonsai are the heart of [Forestry](/plugins/mofood/forestry). This page covers everything from opening your first one to fully kitting it out with skill tomes.

## Getting a bonsai

Bonsai start out **unidentified**: you know their rarity, but not which tree is inside. You can get them from:

- The **[Traveling Merchant](/plugins/mofood/town#traveling-merchant)**, if one is in stock today
- **[Delivery](/plugins/mofood/deliveries)** reward packages (the main source of the rare ones)
- Event rewards, like Halloween's Trick or Treat Bags

Right-click an unidentified bonsai to open it. It turns into a random tree (from the ones your Forestry level has unlocked) with randomly rolled stats.

## Rarities

The rarer the bonsai, the higher its stats can roll and the further you can upgrade it.

| Rarity | Quantity & Nomseplier roll | Max stat upgrades | Shards when salvaged |
|-|-|-|-|
| <Item id="COMMON_BONSAI" name="Common" /> | 0–25% | 5 | 1 |
| <Item id="UNCOMMON_BONSAI" name="Uncommon" /> | 0–50% | 10 | 3 |
| <Item id="RARE_BONSAI" name="Rare" /> | 0–75% | 25 | 5 |
| <Item id="EPIC_BONSAI" name="Epic" /> | 0–100% | 50 | 8 |
| <Item id="LEGENDARY_BONSAI" name="Legendary" /> | 0–125% | 75 | 12 |
| <Item id="MYTHIC_BONSAI" name="Mythic" /> | 50–150% | 100 | 20 |
| <Item id="DIVINE_BONSAI" name="Divine" /> | 100–300% | 200 | 35 |

## Stats

Every opened bonsai has these stats on its item:

| Stat | What it does |
|-|-|
| **Quantity** | Extra drops per harvest. Over 100% means a guaranteed extra drop, plus a chance at more. |
| **Nomseplier** | Extra Noms per harvest. |
| **Speed** | Makes the tree grow faster. It rolls at a tenth of the other stats (a Divine bonsai rolls 10–30%). |
| **Health** | How much soil the tree has left. Starts at 100. |
| **Golden Leaves** | The tree's own experience, used for [skill tomes](#skill-tomes). |
| **Skills** | The skill tomes equipped on this bonsai. |

## Placing and growing

1. Stand where you want it and place the bonsai like a block. You need the tree's Forestry level, and there's a limit on how many bonsai you can have placed at once.
2. Right-click it to open its menu, then **click the sapling** to start growing.
3. Wait. The menu shows the growth percentage and time remaining.
4. Once it's done, harvest it from the same menu.

A harvest gives you the tree's **drop**, **Noms**, **Forestry XP** and **Golden Leaves**.

:::caution
You can't break a placed bonsai. To move it, open its menu and use the pick-up option. To find all your bonsai, use `/food bonsai locations`.
:::

## Health and compost

Every harvest uses up some of the bonsai's **soil** (its health). When the soil runs out, the tree can't grow until you give it more. If a tree "dies", feeding it compost brings it back.

To make **compost**:

1. Buy a **MoFood Composter** from the [Bonsai Shop](/plugins/mofood/town#bonsai-shop) (1,000 Noms) and place it.
2. Right-click it and put in spare MoFood crops.
3. Every **64 crops** become **1 compost**, which takes about a minute per batch. The composter can queue up to 54 compost worth of crops.
4. Take the compost out and click it into your bonsai's compost slot.

**Super Compost** fully refills a bonsai's soil in one go. Drag it onto the bonsai or into its compost slot.

## Skill tomes

Skill tomes are upgrades you slot into a bonsai's **skill tree**. Each one adds a bonus, and like bonsai they come in rarities from Common to Divine. Open the skill tree from the bonsai's menu to equip, upgrade or take out tomes. Taking a tome out costs a fee.

| Tome | What it does |
|-|-|
| **Bountiful** | More drops from the bonsai. |
| **Double Harvest** | Chance to double the harvest. |
| **Golden Leaves** | More Golden Leaves per harvest. |
| **Health** | Each harvest uses less soil. |
| **Mastery** | More Forestry XP per harvest. |
| **Noms** | More Noms per harvest. |
| **Time Skip** | Chance to skip part of the growth time. |
| **Seasonal Synergy** | Different bonuses depending on the current season. |
| **Money Tree** *(Divine)* | Turns part of the Noms you'd earn into server money instead. |
| **Lunar Surge** *(Divine)* | Halves growth time at night. |
| **Solar Surge** *(Divine)* | Halves growth time during the day. |
| **Quester** *(Divine)* | Lets you instantly finish a quest. |

Tomes come from [deliveries](/plugins/mofood/deliveries#reward-packages) and other rewards. Higher-rarity deliveries give the rarer tomes.

## Bonsai management

`/food bonsai manage` opens the management menu, where you can:

- **Salvage** unopened bonsai into **Bonsai Shards** (see the table above).
- **Upgrade stats.** Spend Bonsai Shards to raise a stat by +1% at a time. Each upgrade costs a bit more than the last, up to the rarity's cap.
- **Convert tomes** you don't need into bottles of Golden Leaves.
- See an overview of all your bonsai.
