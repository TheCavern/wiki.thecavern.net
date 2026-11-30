---
title: Deliveries
slug: /plugins/mofood/deliveries
sidebar_position: 15
description: Food orders from townsfolk, their rarities, reputation and upgrades.
---

import Item from '@site/src/components/MoFood/Item';

# Deliveries

Deliveries are food orders from the townsfolk. Someone asks for a big batch of one or more dishes. You cook them, send them off, and once the order arrives you get a **reward package**, plus **reputation** that unlocks delivery upgrades.

:::info[Unlocking deliveries]
Deliveries unlock at **Cooking level 50**. Open them from `/food` → **Deliveries**.
:::

## How a delivery works

1. **A new order arrives** about every hour, as long as you have a free delivery slot.
2. **Check the order.** Click it to see which dishes and how many the customer wants, plus how long you have before it expires.
3. **Cook it.** You can cook straight from the order screen. It pulls ingredients from your pouch like normal cooking.
4. **Send it off.** Once everything's ready, the order goes out. It takes a while to arrive (see the table below).
5. **Claim your rewards** once it says *Arrived!*. Click it to open the reward package.

If an order expires before you finish it, it just disappears. Click it to clear it out of the slot.

## Rarities

Every order has a rarity. Rarer orders ask for more food and pick from higher level dishes, but give more reputation and much better reward packages.

| Rarity | Chance | Dishes asked for | Amount per dish | Max dish level | Expires after | Delivery time | Reputation |
|-|-|-|-|-|-|-|-|
| 🟂 **Classic** | ~35% | 1 | 100–250 | 10 | 12h | 10m | 100 |
| 🟆 **Signature** | ~23% | 2 | 200–500 | 20 | 12h | 15m | 150 |
| 🟉 **Elite** | ~16% | 2 | 300–600 | 35 | 12h | 20m | 200 |
| 🟌 **Deluxe** | ~12% | 3 | 300–750 | 50 | 6h | 35m | 250 |
| 🟔 **Exquisite** | ~7% | 3 | 300–750 | 75 | 3h | 45m | 300 |
| 🌟 **Exotic** | ~5% | 4 | 400–1,000 | 100 | 2h | 1h | 500 |
| ࿊ **Special** | ~2% | 6 | 600–1,500 | Any | 2h | 1h | 1,000 |

## Reward packages

Each rarity has its own reward package. When you open it you get one random reward from its list. Higher rarities have better odds at the good stuff.

| Package | Possible rewards |
|-|-|
| **Classic** | Bonsai (Common → Legendary), compost, random ingredients, Common skill tome, <Item id="SMALL_NOM_POUCH" />, reroll tokens |
| **Signature** | Bonsai (Uncommon → Legendary), random ingredients, Golden Leaves tome, <Item id="SMALL_NOM_POUCH" />, reroll tokens |
| **Elite** | Bonsai (Uncommon → Legendary), random ingredients, Golden Leaves and Health tomes, <Item id="MEDIUM_NOM_POUCH" />, reroll tokens |
| **Deluxe** | Bonsai (Rare → Mythic), Blueprint, random ingredients, Noms and Health tomes, <Item id="MEDIUM_NOM_POUCH" />, reroll tokens |
| **Exquisite** | Bonsai (Rare → Mythic), Blueprint, random ingredients, Noms, Bountiful and Double Harvest tomes, <Item id="LARGE_NOM_POUCH" />, reroll tokens |
| **Exotic** | Bonsai (Legendary → **Divine**), Blueprint, Growth Chamber, 64 compost, Divine Lunar/Solar Surge and Quester tomes, <Item id="LARGE_NOM_POUCH" />, reroll tokens |

## Reputation

Every completed delivery gives you reputation. As your reputation grows you go up in rank, and each rank unlocks more [upgrades](#upgrades).

| Rank | Reputation needed |
|-|-|
| Freshman Courier | 0 |
| Speedy Server | 1,000 |
| Gourmet Courier | 3,000 |
| Culinary Connoisseur | 7,000 |
| Delivery Maestro | 12,000 |
| Culinary Virtuoso | 25,000 |

## Upgrades

Spend Noms on upgrades in the deliveries menu to make deliveries faster and more rewarding. Each upgrade level costs more than the last.

| Upgrade | What it does | Max level | Starting cost | Rank needed |
|-|-|-|-|-|
| **Speedy Deliverer** | Orders arrive 5% faster per level | 10 | 25,000 Noms | Speedy Server |
| **Progressive Packer** | +1 delivery slot per level, so you can work on more orders at once | 8 | 50,000 Noms | Gourmet Courier |
| **Offline Catch-up** | Get orders for the time you were offline | 3 | 250,000 Noms | Gourmet Courier |
| **Culinary Expertise** | Customers ask for fewer dishes | 3 | 75,000 Noms | Culinary Connoisseur |
| **Doubledown Deliverer** | +10% chance per level of getting two orders at once | 5 | 250,000 Noms | Delivery Maestro |
| **Diplomatic Courier** | Unlocks **Special** orders | 1 | 5,000,000 Noms | Culinary Virtuoso |
| **Specialist Courier** | Makes Special orders more likely (up to 2× at max) | 5 | 500,000 Noms | Culinary Virtuoso |

## Discarding orders

Don't like an order? You can **discard** it, at the cost of a **discard card**. You earn a discard card for every delivery you complete, and can hold up to **3** at a time. Discarding frees up the slot for a new order.

:::tip[Can't wait for the next order?]
Right-click an **Instant Delivery Voucher** to get a new order straight away. There's a 30 minute cooldown between vouchers.
:::
