---
title: Gardening
slug: /plugins/mofood/gardening
description: How MoFood crops work, from planting to harvesting.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';

# Gardening

Gardening is where most players start in MoFood. You plant custom crops, harvest them for ingredients, and earn Noms and **Gardening XP** each time.

<Gallery ids={['TOMATO', 'LETTUCE', 'CORN', 'STRAWBERRY', 'BLUEBERRY', 'CHILI_PEPPER', 'RICE', 'TEA_LEAF']} size={32} iconOnly />

## Getting seeds

Buy seeds from **[Seed Seller Sally](/plugins/mofood/town#seed-shop)** in the town (`/warp town`). She only sells seeds that grow in the current season, and each seed costs 5 Noms per Gardening level it needs.

The full list of crops, their seasons and their levels is on the **[Crops](/plugins/mofood/gardening/crops)** page.

## Planting

MoFood seeds plant just like vanilla ones:

1. Hoe some dirt next to water to make farmland.
2. Right-click the farmland with the seed.
3. Wait for it to grow.

A couple of crops are special:

- <Item id="RICE_SEEDS" /> is planted on **sand** next to water, and grows upwards like sugar cane.
- <Item id="HOPS_SEEDS" /> is planted on plain **dirt** next to water.

You need the Gardening level shown on the seed to plant it.

## Seasons matter

Every crop has one or more seasons it grows in. Outside those seasons it just sits there and doesn't grow. Check the current season in the **Tab** menu or in `/food` before you plant. See [Seasons](/plugins/mofood/seasons) for how long each season lasts.

:::tip[Not sure if it's growing?]
Right-click a crop to see its growth stage. You can turn this message on or off with the **Growth Message** [setting](/plugins/mofood/settings).
:::

## Harvesting

Break a fully grown crop to harvest it. You get:

- The crop's **ingredient** (with **Auto Pickup** on, it goes straight into your inventory)
- **Gardening XP**, which is higher for rarer crops
- A few **Noms**
- Progress towards that crop's [milestone](/plugins/mofood/milestone)

Store the ingredients in your **Ingredient Pouch** (`/food` → Ingredient Pouch, or `/food ingredients deposit`) so you can cook with them.

:::caution
The **Seed Breaking** [setting](/plugins/mofood/settings) stops you from breaking crops that aren't fully grown. Turn it on if you keep accidentally breaking your seedlings.
:::

## Handy farming items

These tools make big farms much less tedious:

| Item | What it does | Where to get it |
|-|-|-|
| **[Farming Tool](/plugins/mofood/farming_tool)** | Your own hoe that levels up, gets enchantments and boosts every harvest. | Blueprint from the [Quest Shop](/plugins/mofood/town#quest-shop) |
| **Hoe of Tilling** | Tills a big area of land at once (up to 50 blocks). | [Traveling Merchant](/plugins/mofood/town#traveling-merchant) |
| **Seed Basket** | Plants a selected seed over a big area at once (up to 50 blocks). | [Traveling Merchant](/plugins/mofood/town#traveling-merchant) |
| **Basket of Harvests** | Right-click a field to harvest up to 50 connected crops at once. | Special rewards |
| **Seed Remover** | Pulls up planted crops (up to 50 blocks) and gives the seeds back. | Special rewards |
| **Auto Water Bucket** | A bucket that refills itself. | [Quest Shop](/plugins/mofood/town#quest-shop) |

## Growth Regulators

A **Growth Regulator** is a rare artifact that "breathes life into crops out of season". Placed near your farm, it can make crops grow even when it's the wrong season. It runs on fuel, and you can improve it by left-clicking it with **Growth Regulator Upgrades** (more boost stages, a better chance, a bigger fuel tank or lower fuel use).

## Going further

- Grow **star ingredients** in [Growth Chambers](/plugins/mofood/magical_farming/growth_chamber).
- Level your [Farming Tool](/plugins/mofood/farming_tool) for bigger harvests.
- Complete crop [quests](/plugins/mofood/quests) for extra rewards.
