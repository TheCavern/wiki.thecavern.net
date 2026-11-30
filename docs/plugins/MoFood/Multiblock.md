---
title: Multiblocks
slug: /plugins/mofood/multiblock
sidebar_position: 19
description: How to build MoFood's multiblock structures, like the Fermenter and barrels.
---

# Multiblocks

Some MoFood machines aren't items. They're **multiblock structures**: little builds made from normal Minecraft blocks in a set pattern. Once the pattern is right, right-clicking the "core" block opens the machine.

## Structures

| Structure | Used for | Click this block |
|-|-|-|
| **Fermenter** | Making mashes and some drinks | Cauldron |
| **Distiller** | Distilling spirits | Dispenser |
| **Brewing Vat** | Quick brewing by dropping ingredients in | Water Cauldron |
| **Small Barrel** | Ageing 1 drink | Tripwire Hook |
| **Large Barrel** | Ageing 3 drinks | Tripwire Hook |
| **Bakery** | A shortcut to the Bakery kitchen | Iron Trapdoor |

See [Brewing](/plugins/mofood/brewing#the-brewing-stations) for which blocks each brewing station needs.

## Building one

You don't need to memorise the layouts:

1. Type `/food multiblock info` to see the list of structures.
2. Type `/food multiblock tool` to get a **Preview Wand**.
3. Use the wand to show a ghost preview of the structure in the world.
4. Place the real blocks over the preview.
5. Right-click the core block to check it works.

:::tip[Placers]
Some structures come as **Placer** items. Place one down and it slowly builds the whole structure for you. It only starts if it won't replace any blocks that are already there, so clear the space first.
:::

## Managing your structures

The multiblock menu also lists the structures you've built, so you can keep track of them. If you break part of a structure, the menu asks you to confirm first so you don't wreck it by accident.
