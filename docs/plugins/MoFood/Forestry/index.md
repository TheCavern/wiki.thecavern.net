---
title: Forestry
slug: /plugins/mofood/forestry
description: Grow bonsai trees for fruit, nuts, spices and Noms.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';
import Trees from '../_generated/trees.mdx';

# Forestry

Forestry is all about **bonsai**: small potted trees you place in your base. Each one slowly grows, and when it's done you harvest it for fruit, nuts or spices, plus a pile of Noms and **Forestry XP**. Bonsai are also the only way to get many of the fruits and spices you'll need for cooking.

<Gallery ids={['APPLE', 'BANANA', 'LEMON', 'ORANGE', 'CHERRY', 'PEACH', 'ALMOND', 'WALNUT', 'CINNAMON', 'COFFEE_BEAN', 'MAPLE_SYRUP']} size={32} iconOnly />

## How it works in short

1. **Get an unidentified bonsai.** Buy one from the [Traveling Merchant](/plugins/mofood/town#traveling-merchant), or earn one from [deliveries](/plugins/mofood/deliveries) and events.
2. **Open it** by right-clicking it. You get a random tree with random stats. Rarer bonsai roll better stats.
3. **Place it** somewhere in your base. You need the Forestry level of that tree to place it.
4. **Start it growing**: right-click the bonsai and click the sapling.
5. **Harvest** it when it's done, and keep its soil topped up with **compost**.

The full guide, with rarities, stats, compost and skill tomes, is on the **[Bonsai](/plugins/mofood/forestry/bonsai)** page.

## Trees

Each tree drops one ingredient. Higher level trees take longer to grow but give more Noms and XP per harvest. Growth times below are before your bonsai's **Speed** stat and any skills are applied.

<Trees />

:::info
When you open an unidentified bonsai, you'll get one of the trees you've already unlocked with your Forestry level. Levelling Forestry unlocks the rarer trees.
:::

## Forestry XP

You earn Forestry XP every time you harvest a bonsai. The amount depends on the tree, and you can raise it with the **Mastery Skill** [tome](/plugins/mofood/forestry/bonsai#skill-tomes). Tree harvests also count towards **[Tree Milestones](/plugins/mofood/milestone#tree-milestone)**.
