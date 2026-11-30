---
title: Quests
slug: /plugins/mofood/quests
sidebar_position: 14
description: Daily quests, difficulties, Quest Points, Quest Rush and community quests.
---

import Item from '@site/src/components/MoFood/Item';
import QuestShop from './_generated/shop_quest.mdx';

# Quests

Quests are short tasks like "harvest 80 crops" or "cook 40 dishes". They're one of the best ways to earn **Quest Points**, which you need for your Farming Tool and the Quest Shop.

:::info[Unlocking quests]
Quests unlock at **Cooking level 20**. Open them from `/food` → **Quests**.
:::

## How quests work

- You get **5 quests** to pick from, and the selection **refreshes every 6 hours**.
- Each quest has 1 to 3 objectives, all of the same type.
- The amount you need is random, then multiplied by the quest's difficulty.
- Once you accept a quest, you keep it even after the selection refreshes. (Expert quests still have to be finished before their time runs out.)

### Objective types

| Type | What you do | Base amount |
|-|-|-|
| 🌱 **Crop** | Harvest crops | 50–125 |
| 🍳 **Consumable** | Cook dishes | 25–75 |
| 🌳 **Tree** | Harvest bonsai | 3–10 |
| 🍺 **Brewing** | Brew drinks with at least a certain quality (ageing stage 3–15) | 1–3 |

## Difficulties

Harder quests ask for more but pay a lot more. You unlock difficulties as your Cooking level goes up.

| Difficulty | Unlocks at | Amount needed | Rewards | Time limit |
|-|-|-|-|-|
| Easy | Cooking 20 | ×1 | ×1 | None |
| Medium | Cooking 30 | ×1.5 | ×1.3 | None |
| Hard | Cooking 40 | ×2 | ×1.8 | None |
| Expert | Cooking 50 | ×3 | ×2.5 | 12 hours |

### Rewards

Before the difficulty multiplier, a quest gives:

| Reward | Base amount |
|-|-|
| 💵 Money | $1,000 |
| ✨ XP | 200 |
| 📈 Mastery XP | 50 |
| 🏅 Quest Points | 1 |

Quest Points are always rounded **up**, so even a Medium quest gives 2.

:::tip[Stuck with bad quests?]
A <Item id="QUEST_REROLL" /> gives you a fresh set of quests. You can buy them from the [Traveling Merchant](/plugins/mofood/town#traveling-merchant) or get them from deliveries. A **Quester** bonsai tome can even finish a quest for you instantly.
:::

## Quest Points

Quest Points are MoFood's second currency. You earn them from quests, Quest Rush streaks and community quests, and spend them on:

- Unlocking [farming tool enchantments](/plugins/mofood/farming_tool/enchantments) and their prestiges
- [Tool tier upgrades](/plugins/mofood/farming_tool/upgrades)
- Items in the **Quest Shop**

### Quest Shop

<QuestShop />

## Quest Rush

**Quest Rush** is a challenge mode for when you want to grind. It costs **200,000 Noms** to enter. You get a quest of the type you choose and have to finish it within a time limit. Every quest you finish adds one to your **streak** and makes the next one about 10% bigger (up to 3× the starting amount). Miss the timer and the rush ends.

| Type | Time per quest |
|-|-|
| Crop | 1 hour |
| Consumable | 1 hour |
| Tree | 2 hours |
| Brewing | 1.5 hours |

Rushes start at Medium difficulty. Hitting streak checkpoints gives bonus rewards:

| Streak | Bonus |
|-|-|
| 5 | 10 Quest Points + <Item id="SMALL_NOM_POUCH" /> |
| 10 | 15 Quest Points |
| 15 | 15 Quest Points + <Item id="MEDIUM_NOM_POUCH" /> |
| 20 | 20 Quest Points |
| 25 | 50 Quest Points (max streak) |

## Community Quests

Sometimes (about 1 in 10 refreshes) a **community quest** shows up. It's one huge goal the whole server works on together, like:

- Cooking 5,000–25,000 dishes
- Earning 500,000–2,500,000 mastery XP
- Growing bonsai for 20–100 hours in total
- Harvesting 10,000–100,000 crops

When the server finishes it, everyone who helped with at least **5%** of the goal gets a reward: money, mastery XP and **25 Quest Points**. The player who rerolled it into existence gets a double share and **50 Quest Points**.
