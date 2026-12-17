---
title: Your AI Has No Taste (Yet) - Fixing AI-Generated UI with Agent Skills
date: 2026-12-17
description: AI agents ship working UI that all looks the same. Here's how I layer four agent skills — frontend-design, Impeccable, Taste Skill and Emil Kowalski's skills — to get interfaces that look designed, not generated.
thumbnail: /blogs/ai-ui-skills/thumbnail.png
keywords:
  - AI
  - Agent Skills
  - Claude Code
  - UI Design
  - Frontend Development
  - Animation
---

Open any five side projects built with an AI agent this year and you can play a game of bingo. Purple-to-blue gradient hero. Inter everywhere. A big number with a tiny label under it. Three feature cards with an icon in a rounded square. A "Get Started" button that gets you started on nothing in particular.

None of it is *wrong*. It compiles, it's responsive-ish, the contrast passes. It's just that it looks like the average of every landing page the model has ever seen — because that's literally what it is.

The good news: this isn't a model problem you have to wait out. It's a **context** problem. The agent doesn't know what you consider good, so it falls back to the safest guess. Agent skills fix that by handing it the taste, vocabulary and checks that a good designer carries around in their head.

In this post I'll walk through the four skills I use together, what each one is actually good at, and the workflow that ties them up.

## First, What Is a "Skill"?

A skill is a folder with a `SKILL.md` file (plus optional scripts and references) that an agent loads **only when the task needs it**. Think of it as a playbook the agent can pull off the shelf: "you're building a frontend? here's how to think about typography, color and motion before you write a single div."

They work across Claude Code, Codex, Cursor, OpenCode and others, and most are installed with one command through the [skills CLI](https://www.skills.sh/):

```bash
npx skills add <owner>/<repo>
```

Because they're just markdown, they cost nothing until triggered and you can read every rule they impose. That matters — you should know *why* your agent made a choice.

## The Four Tells of AI-Generated UI

Before installing anything, it helps to name what we're fixing. Almost every "AI slop" interface fails in one of four ways:

1. **No point of view** — the design isn't *about* anything. A coffee roaster and a DevOps tool get the same hero.
2. **Default vocabulary** — gradient accents, nested cards, icon tiles, numbered section labels, beige-on-beige "safe" palettes.
3. **Never actually looked at** — the agent wrote the CSS but never saw the render. Text clips at 375px, an image 404s, spacing drifts.
4. **Lifeless or over-animated** — either nothing moves, or everything fades in with `ease-in-out` over 600ms like a 2016 Bootstrap theme.

Each skill below attacks one of these. That's why I stack them instead of picking a favourite.

## 1. frontend-design — Give the Design a Point of View

**Fixes:** no point of view

Anthropic's [frontend-design](https://www.skills.sh/anthropics/skills/frontend-design) skill is the one I'd install first. Its core idea is simple and surprisingly effective: **commit to an aesthetic direction before writing code.**

Instead of jumping to components, the agent first grounds the design in the subject — the industry, its materials, its vernacular — and then picks a direction: brutalist, editorial, retro-futuristic, luxury, organic, whatever fits. Everything after that (fonts, palette, layout, motion) has to serve that choice.

A few rules from it that changed my output the most:

- **Lead with what's characteristic of the subject**, not the default "big stat + label + gradient" hero.
- **Typography carries personality.** One or two clearly distinct families, a deliberate type scale, line lengths under ~80 characters.
- **Palettes live in CSS variables** and avoid the clichéd schemes.
- **Motion, spatial composition and texture** are treated as first-class, not garnish.

```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
```

The trick is to *let it ask*. If your brief doesn't say what the product is, the skill will propose a subject and check with you. Answer properly — that one paragraph of context is worth more than any amount of "make it modern and clean".

## 2. Impeccable — A Design Vocabulary (and a Linter for Slop)

**Fixes:** default vocabulary

[Impeccable](https://impeccable.style/) describes itself as the missing design vocabulary for agents, and that's exactly the gap it fills. "Make it look better" is a useless prompt. "Run `typeset`, then `quieter`, then `polish`" is not.

It ships a set of commands grouped by intent:

- **Create:** `shape`
- **Evaluate:** `critique`, `audit`
- **Refine:** `typeset`, `layout`, `colorize`, `animate`, `delight`, `bolder`, `quieter`, `overdrive`, `simplify`, `distill`, `clarify`, `adapt`, `harden`, `polish`, `optimize`, `onboard`
- **System:** `init`, `extract`, `document`, `live`, `generate`

The part I love most is the **anti-pattern detector** — dozens of checks for the exact defaults that scream "an AI made this": italic serif display headings, side-tab borders, nested cards, icon tile stacks, numbered section labels, "AI beige" palettes, vague headlines, generic CTAs, placeholder-only form labels.

With hooks turned on, it runs those checks as the agent works, so slop gets caught at write time instead of in your code review.

```bash
npx skills add pbakaus/impeccable
```

Then in your agent:

```text
/impeccable init
/impeccable hooks on
```

My favourite pair is `distill` (strip the design to its essence) followed by `polish` (the final quality pass). Most AI UI has too much in it; subtracting is usually the biggest win.

## 3. Taste Skill — Make the Agent Actually Look at Its Work

**Fixes:** never actually looked at

Here's the uncomfortable truth: most agents design blind. They write markup and declare victory without ever seeing the pixels.

[Taste Skill](https://www.tasteskill.dev/) closes that loop. On top of design references, imagery and rules against generic layouts, it has the agent **render the page in a real browser at desktop, tablet and phone widths**, spot problems — uneven margins, clipped text, missing images, layouts that collapse on small screens — fix them, and check again.

That render → inspect → fix cycle is what a human does without thinking about it, and it's the single biggest reason AI UI feels "almost right".

```bash
npx skills add Leonxlnx/taste-skill
```

It needs Node 22+ and a Chromium-based browser available locally. Run the same command again to update. It's MIT-licensed, free and needs no API keys.

## 4. Emil Kowalski's Skills — Motion and the Invisible Details

**Fixes:** lifeless or over-animated

If you've used [Sonner](https://sonner.emilkowal.ski/) or [Vaul](https://vaul.emilkowal.ski/), you've felt Emil Kowalski's work. His [skills repo](https://github.com/emilkowalski/skills) packages that design-engineering sense into something an agent can follow.

His framing is the best summary of this whole post: agents don't lack ability, they lack *taste* — the wrong easing curve, a solid border where a soft shadow belongs. Individually tiny, collectively the difference between "generated" and "crafted".

The collection is big, but these are the ones I reach for:

- **`emil-design-eng`** — the main philosophy skill: press states, popover origins, tooltip timing, transitions vs keyframes.
- **`animate`** — builds an animation in the right order: *should* it animate, which property, which curve, which duration, how it interrupts, how it exits.
- **`remove-animations`** — finds motion that shouldn't exist (animated keyboard actions, delayed tooltips) and deletes it. Underrated.
- **`choreograph`** — staggered lists and hero entrances that read as one motion instead of ten.
- **`break-ui`** — feeds your component worst-case data: very long names, empty lists, huge counts, emoji, non-Latin text.
- **`fix-layout-shift`** / **`interrupt-ui`** — finds content that jumps and animations that can't be interrupted mid-flight.
- **`learn-taste`** — turns your corrections during a session into rules saved in `DESIGN.md`, so you stop repeating yourself.

```bash
npx skills@latest add emilkowalski/skills
```

Or as a Claude Code plugin:

```text
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
```

Plugin skills are namespaced, so you'd call `/emil:animate`, `/emil:break-ui` and so on.

## Putting It Together: My Workflow

Installing four skills and hoping for the best doesn't work — they overlap, and the agent needs to know which hat to wear. This is the order I run them in:

```text
1. Direction    → frontend-design     "What is this, and what should it feel like?"
2. Build        → frontend-design     First real implementation
3. De-slop      → impeccable audit    Catch the AI defaults
                  impeccable distill  Remove what doesn't earn its place
4. Verify       → taste-skill         Render at 3 widths, fix, re-check
5. Stress       → emil:break-ui       Worst-case data
6. Motion       → emil:animate / emil:remove-animations
7. Finish       → impeccable polish   Final pass
8. Remember     → emil:learn-taste    Save corrections to DESIGN.md
```

Steps 3 to 7 are cheap and iterative. Step 1 is the one people skip, and it's the one that matters most.

## Prompting Still Matters

Skills raise the floor, they don't read your mind. Compare these two prompts:

```text
❌ Build a landing page for my habit tracker app. Make it modern and clean.
```

```text
✅ Build a landing page for Ember, a habit tracker for night-shift nurses.
   It should feel calm and low-light — think a hospital corridor at 3am,
   not a fitness app. Primary action: join the waitlist.
   Use frontend-design to pick a direction and confirm it with me first,
   then run impeccable audit and taste-skill before you show me anything.
```

The second one gives the skills something to work with: a subject, a mood, a single goal, and an explicit order of operations. The first one guarantees the purple gradient.

## Cheat Sheet

- **Design has no identity** → frontend-design
- **Looks like every other AI site** → Impeccable
- **Breaks on mobile, clipped text, missing images** → Taste Skill
- **Motion feels off, UI breaks on edge cases** → Emil Kowalski's skills

All four in one go:

```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
npx skills add pbakaus/impeccable
npx skills add Leonxlnx/taste-skill
npx skills@latest add emilkowalski/skills
```

## A Few Honest Caveats

- **More skills ≠ better.** If two skills give conflicting advice in the same turn, the agent splits the difference and you get mush. Invoke them by stage, as above.
- **Read the SKILL.md files.** They're short. Knowing the rules lets you override them on purpose.
- **Keep your own `DESIGN.md`.** The skills give general taste; your project needs *specific* taste — your colours, your spacing scale, your "we never do X". That file is what makes the agent feel like a teammate.
- **You're still the designer.** As Emil puts it, AI amplifies expertise rather than replacing it. The skills encode someone else's judgment; your job is to develop your own so you can tell when they're wrong.

## Wrapping Up

AI-generated UI looks generic because we give agents generic context. Agent skills are the cheapest way I've found to change that: a point of view from **frontend-design**, a vocabulary and slop detector from **Impeccable**, real visual verification from **Taste Skill**, and motion craft from **Emil Kowalski's skills**.

Install them, run them in order, write a better brief, and your next "built with AI" project might not look built with AI at all.
