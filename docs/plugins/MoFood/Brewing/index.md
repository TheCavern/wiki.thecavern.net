---
title: Brewing
slug: /plugins/mofood/brewing
description: Ferment, distill, brew and barrel-age your own drinks.
---

import Item from '@site/src/components/MoFood/Item';
import Gallery from '@site/src/components/MoFood/Gallery';
import Fermenter from '../_generated/fermenter.mdx';
import Distiller from '../_generated/distiller.mdx';
import BrewingVat from '../_generated/brewing_vat.mdx';
import DistillerFuel from '../_generated/distiller_fuel.mdx';

# Brewing

Brewing lets you make your own drinks, from a simple beer to a well-aged whiskey. It takes longer than cooking, because drinks get better the longer they sit in a barrel, but a fully aged drink gives some of the best potion effects in MoFood.

<Gallery ids={['BEER', 'SAKE', 'APPLE_CIDER', 'RICE_WINE', 'LIMONCELLO', 'WHISKEY', 'HONEY_MEAD', 'VODKA', 'PEACH_BRANDY', 'BERRY_WINE']} size={28} />

Brewing has its own mastery, **Brewing**, which you level by making and ageing drinks. Every drink and station recipe needs a certain Brewing level.

## How brewing works

Every drink goes through the same three steps:

1. **Prepare.** Turn raw crops into a *mash* in the **Fermenter**, or brew straight away.
2. **Make the drink** in the **Fermenter**, **Distiller** or **Brewing Vat**, depending on the drink.
3. **Age it** in a **Barrel**. The longer it ages, the stronger its effects.

The full list of drinks, what they need and what they do is on the **[Drinks](/plugins/mofood/brewing/drinks)** page.

## The brewing stations

The stations are **multiblock structures**. You build them in the world from normal blocks, then right-click the right block to use them. You don't have to work out the layout yourself:

- `/food multiblock info` shows every structure and its blocks.
- `/food multiblock tool` gives you a **Preview Wand** that shows a ghost of the structure where you're looking, so you can build over it.

See [Multiblocks](/plugins/mofood/multiblock) for more.

### Fermenter

The Fermenter turns grains and fruit into **mashes**, plus a few finished drinks like cider and mead.

**Blocks:** 1 Cauldron, 1 Hopper, 1 Glass, 2 Iron Bars, 4 Stone Brick Walls. **Use it by** right-clicking the cauldron.

1. Fill it with water: shift-right-click the cauldron with a **Water Bucket** (+25 water, up to 100).
2. Right-click the cauldron and pick a recipe from the recipe book.
3. The ingredients are taken from your **inventory** (not your pouch), so bring them with you.
4. Come back when the timer is done and collect the result.

<Fermenter />

### Distiller

The Distiller makes the stronger spirits. It needs both **water** and **fuel**.

**Blocks:** 12 Waxed Chiseled Copper, 9 Waxed Copper Blocks, 1 Waxed Cut Copper Stairs, 1 Campfire, 1 Glass, 1 Dispenser and a water source inside. **Use it by** right-clicking the dispenser.

Top up its fuel and water by clicking the dispenser with the items below (each tank holds 100):

<DistillerFuel />

<Distiller />

### Brewing Vat

The Brewing Vat is the quickest station. There are no menus: you just throw the ingredients in.

**Blocks:** 1 Water Cauldron, 1 Campfire, 4 Waxed Cut Copper Stairs, 4 Waxed Copper Trapdoors.

1. Make sure the cauldron has water in it (each recipe uses one water level).
2. **Drop** (Q) the exact ingredients into the cauldron.
3. If they match a recipe, the drink pops out on top.

<BrewingVat />

### Barrels

Barrels are where drinks **age**. A drink you take straight from a station is at stage 0. Leave it in a barrel and it slowly moves up through 15 ageing stages, getting new effects every 3 stages.

| Barrel | Slots | Blocks |
|-|-|-|
| **Small Barrel** | 1 drink | Barrel, Tripwire Hook, Spruce Trapdoors, Scaffolding, Decorated Pot |
| **Large Barrel** | 3 drinks | 2 Barrels, Tripwire Hook, Spruce Planks, Spruce Stairs, Spruce Wood, Spruce Trapdoors, Decorated Pot |

Right-click the **tripwire hook** to open the barrel, then place a drink in an empty slot. The barrel shows how long it's been ageing and its current stage. Click it to take it out whenever you like. Ageing keeps going while you're offline.

Each barrel also keeps a short **ageing history** (the last 3 results per slot) and has a book that shows how each drink's effects change with age.

## Ageing stages

Each drink has its own time per stage (see [Drinks](/plugins/mofood/brewing/drinks)). The stage is shown as stars, and the colour of the stars tells you the tier:

| Stages | Stars |
|-|-|
| 1–3 | 🟫 Bronze ★ → ★★★ |
| 4–6 | ⬜ Silver ★ → ★★★ |
| 7–9 | 🟨 Gold ★ → ★★★ |
| 10–12 | 🟦 Diamond ★ → ★★★ |
| 13–15 | 🟪 Amethyst ★★★ |

Effects unlock at stages **3, 6, 9, 12 and 15**.

## Brewing XP

You get Brewing XP when you take an aged drink out of a barrel. Longer ageing and stronger drinks (higher intoxication) give more XP.

## Drinking

Drinking gives you every effect the drink has unlocked so far, but it also makes you **intoxicated**. Every drink adds to your intoxication, and the more you drink the stronger the side effects get. Pace yourself!

:::tip[Brewing quests]
Brewing [quests](/plugins/mofood/quests) ask for drinks of a minimum quality (ageing stage), so it's worth keeping a few well-aged drinks on hand.
:::
