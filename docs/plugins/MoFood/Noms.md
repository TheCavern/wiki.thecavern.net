---
title: Noms
slug: /plugins/mofood/noms
sidebar_position: 3
description: MoFood's currency, how to earn it and what to spend it on.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';

# Noms

**Noms** are MoFood's own currency. You'll use them for nearly everything in the plugin, so it pays to start saving early. To check your balance, open `/food` and hover over your head.

Noms are separate from the server's regular money ($). Some MoFood rewards give money too, but shops in the town only take Noms (or [Quest Points](/plugins/mofood/quests#quest-points)).

## Earning Noms

- **Harvesting crops**. Every harvest pays a few Noms.
- **Harvesting bonsai**. Bigger, older trees pay more. The bonsai's *Nomseplier* stat boosts this.
- **[Milestones](/plugins/mofood/milestone)**. Hitting harvest and cooking milestones pays out Noms.
- **[Quests](/plugins/mofood/quests)** and **[Deliveries](/plugins/mofood/deliveries)**.
- **Farming tool [enchantments](/plugins/mofood/farming_tool/enchantments)** like Stonks, Pirate and Charity.
- **Nom Pouches** (see below).

## Spending Noms

- Seeds from [Seed Seller Sally](/plugins/mofood/town#seed-shop)
- Ingredients from the [Ingredient Shop](/plugins/mofood/town#ingredient-shop) and the [Homebrew Master](/plugins/mofood/town#homebrew-master)
- Growth Chambers and magical seeds from the [Growth Shop](/plugins/mofood/town#growth-shop)
- Bonsai, tools and tokens from the [Traveling Merchant](/plugins/mofood/town#traveling-merchant)
- [Farming tool](/plugins/mofood/farming_tool) upgrades and enchantment prestiges
- [Delivery upgrades](/plugins/mofood/deliveries#upgrades)
- [Quest Rush](/plugins/mofood/quests#quest-rush) entry

:::caution[Big purchases]
Anything that costs 250,000 Noms or more asks you to confirm first, so you can't buy it by accident. You can turn this off with the **Purchase Warning** [setting](/plugins/mofood/settings).
:::

## Nom Pouches

<Gallery ids={['SMALL_NOM_POUCH', 'MEDIUM_NOM_POUCH', 'LARGE_NOM_POUCH', 'GIGANTIC_NOM_POUCH']} size={32} />

Nom Pouches are little loot bags full of Noms. You can't craft them, but they show up as rewards all over MoFood: [Quest Rush](/plugins/mofood/quests#quest-rush) streaks, [delivery](/plugins/mofood/deliveries) packages, event milestones and event shops.

To open one, hold it and right-click. It plays a short animation and gives you a random amount of Noms within its range.

| Pouch | Minimum | Maximum |
|-|-|-|
| <Item id="SMALL_NOM_POUCH" /> | 1,000 | 10,000 |
| <Item id="MEDIUM_NOM_POUCH" /> | 10,000 | 100,000 |
| <Item id="LARGE_NOM_POUCH" /> | 100,000 | 500,000 |
| <Item id="GIGANTIC_NOM_POUCH" /> | 1,000,000 | 2,000,000 |

Your profile's statistics page keeps count of how many pouches of each size you've opened.
