---
title: The Town
slug: /plugins/mofood/town
sidebar_position: 4
description: Where to find every MoFood shop and what each one sells.
---

import Item from '@site/src/components/MoFood/Item';
import IngredientShop from './_generated/shop_ingredients.mdx';
import HomebrewShop from './_generated/shop_homebrew.mdx';
import GrowthShop from './_generated/shop_growth.mdx';
import BoosterShop from './_generated/shop_booster.mdx';
import MerchantShop from './_generated/shop_merchant.mdx';
import QuestShop from './_generated/shop_quest.mdx';

# The Town

The Town sits at **0, 0 in the main world** and is where all the MoFood shopkeepers live. It's a protected area, so you can shop in peace. Get there with:

```
/warp town
```

![The Town](../../assets/img/plugins/MoFood/town.webp)

:::info[Buying more than one]
Shops sell one item per click by default. Some shopkeepers have a button at the bottom of the menu to raise the amount so you can buy in bulk.
:::

## Seed Shop

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![Seed Seller Sally](../../assets/img/plugins/MoFood/npc_seed_seller_sally.png)

</div>

**Location:** 186, 65, -2

**Seed Seller Sally** is your main source of seeds. She lives in the light brown house with the dark brown roof, just ahead and to the right after you `/warp town`.

Sally only stocks seeds that can grow in the **current season**, so her shelves change as the [seasons](/plugins/mofood/seasons) turn. A seed costs **5 Noms per Gardening level** it needs. For example, a seed that unlocks at Gardening 10 costs 50 Noms. The full list of seeds is on the [Crops](/plugins/mofood/gardening/crops) page.

## Ingredient Shop

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![MoGroceries Employee](../../assets/img/plugins/MoFood/npc_mogroceries_employee.png)

</div>

If a recipe asks for something you can't grow, the **MoGroceries Employee** probably sells it. The shop is the grey building with the flat roof across the river, south of the town spawn (turn right after you `/warp town`).

<IngredientShop />

## Growth Shop

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![Growthman Ging](../../assets/img/plugins/MoFood/npc_growthman_ging.png)

</div>

**Location:** 34, 65, -9

Everything you need for [Magical Farming](/plugins/mofood/magical_farming): **Growth Chambers** and the magical seeds that grow inside them.

<GrowthShop />

:::info
Daily limits reset every day.
:::

## Homebrew Master

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![Homebrew Master](../../assets/img/plugins/MoFood/npc_homebrew_master.png)

</div>

**Location:** 155, 66, 1

The Homebrew Master is the MoGroceries of [brewing](/plugins/mofood/brewing). He sells brewing supplies you can't get anywhere else, and ready-made drinks if you'd rather skip the work.

<HomebrewShop />

## Booster Ben

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![Booster Ben](../../assets/img/plugins/MoFood/npc_booster_ben.png)

</div>

**Location:** 160, 67, 0

Booster Ben sells boosters that give you a strong potion effect for 5 minutes. On top of the Noms price, each booster costs some [star ingredients](/plugins/mofood/magical_farming/magical_fruits) (★ shows their quality).

<BoosterShop />

## Traveling Merchant

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![Merchant Mando](../../assets/img/plugins/MoFood/npc_merchant_mando.png)

</div>

**Location:** 247, 70, 67

The Traveling Merchant only has **5 items in stock at a time**, and his stock changes every day. Each item below has a chance of showing up when the stock refreshes. He's the main place to buy [unidentified bonsai](/plugins/mofood/forestry/bonsai), and sometimes has handy tools like the Hoe of Tilling. (Despite the name, he never actually goes anywhere.)

<MerchantShop />

:::tip
A **Merchant Limit Voucher** from the Quest Shop raises your daily limit with the merchant.
:::

## Bonsai Shop

<div style={{ maxWidth: 600, margin: '1rem auto' }}>

![Bonsai Ben](../../assets/img/plugins/MoFood/npc_bonsai_ben.png)

</div>

**Location:** -7, 68, -108

| Item | Price | Unlocks at |
|-|-|-|
| MoFood Composter | 1,000 Noms | Forestry 1 |

The composter turns spare ingredients into compost for your bonsai. See [Bonsai](/plugins/mofood/forestry/bonsai#health-and-compost).

## Quest Shop

The Quest Shop takes [Quest Points](/plugins/mofood/quests#quest-points) instead of Noms. You can open it from the quests menu.

<QuestShop />

- **Blueprint**: right-click it to get your own [Farming Tool](/plugins/mofood/farming_tool).
- **Auto Milking Bucket**: milks cows for you (3 Noms per cow). Shift-right-click to change its settings.
- **Auto Water Bucket**: a bucket that refills itself (small Noms cost per fill).
- **Merchant Limit Voucher**: raises your daily buying limit with the Traveling Merchant.
