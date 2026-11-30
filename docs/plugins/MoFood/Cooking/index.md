---
title: Cooking
slug: /plugins/mofood/cooking
description: How cooking works in MoFood, and every kitchen you can unlock.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';
import Kitchens from '../_generated/kitchens.mdx';
import EventRecipes from '../_generated/event_recipes.mdx';

# Cooking

Cooking is what all your farming is for. You take ingredients from your pouch, pick a recipe in one of the **kitchens**, and get a dish you can eat, hand in for [quests](/plugins/mofood/quests) or send off in [deliveries](/plugins/mofood/deliveries). Every dish also earns you **Cooking XP**.

<Gallery ids={['GRILLED_CHEESE', 'TOMATO_SOUP', 'APPLE_PIE', 'PEPPERONI_PIZZA', 'CAESAR_SALAD', 'CHOCOLATE_SUNDAE', 'CARAMEL_LATTE', 'SALMON_NIGIRI']} size={40} iconOnly />

## How to cook

1. **Fill your Ingredient Pouch.** Open `/food` → **Ingredient Pouch** and click ingredients from your inventory into it, or type `/food ingredients deposit` to dump them all in at once.
2. **Open the kitchens.** `/food` → **Cooking** shows every kitchen. Locked ones show the Cooking level you need.
3. **Pick a dish.** Each dish shows its recipe. If you have everything in your pouch, click it to cook.
4. **Enjoy.** The dish lands in your inventory and you get Cooking XP.

If you're missing something, the chat tells you exactly what and how many. You can also look up any recipe with `/food consumables recipe <dish>`, or search for one with the search button in the kitchen menu.

:::tip[Ingredient pouch controls]
In the pouch menu: **left-click** deposits one of that ingredient, **shift + left-click** deposits all of it, **right-click** takes one out and **shift + right-click** takes out a stack of 64.
:::

## Kitchens

Each kitchen has its own recipes and unlocks at a certain Cooking level. A dish's level is the highest of the kitchen's level and its ingredients' levels, so some recipes in a kitchen unlock later than the kitchen itself.

<Kitchens />

The **Condiments Kitchen** and **Jam Station** don't make meals. They make sauces, spreads and other ingredients that other recipes need.

## Cooking XP

Each dish gives:

> **Cooking XP = dish level + 2 × number of different ingredients**

So complex, high-level dishes level you much faster. The XP for every dish is listed on its kitchen's page.

## Boosted recipes

One recipe at a time is **boosted**. While it's boosted, cooking it gives **double Cooking XP**, and it counts double for milestones. You'll find it highlighted in the cooking menu. A **Boosted Consumable Reroll** <Item id="BOOSTED_REROLL" iconOnly /> picks a new boosted recipe.

## Eating

MoFood food works like normal food: it fills your hunger bar and saturation, and you can eat it even when you're full. The 🍗 column on each kitchen page shows how many drumsticks a dish fills.

## Event dishes

Some dishes can only be made during [events](/plugins/mofood/events), in the **Special Kitchen**.

<EventRecipes />

## Settings

The **Keep Buckets** and **Auto Deposit Condiments** options in [Settings](/plugins/mofood/settings) change what happens to buckets and sauces when you cook.
