---
title: "the hard part of a time capsule is keeping it shut"
date: 2026-12-18
slug: dailyvox-time-capsule-sealed-entries
excerpt: "DailyVox 1.16 lets you seal a journal entry for a month, six months, a year or a date of your choosing. Keeping a sealed entry out of search, the Twin, the widgets and the mood calendar took one filter that every surface in the app now goes through."
tags: [dailyvox, on-device, ios, android, privacy, journaling, product]
---

[DailyVox](https://apps.apple.com/app/id6760454642) 1.16 on iPhone and 1.5 on Android shipped on December 16. The headline feature is Time Capsule, which lets you seal an entry and not see it again until a date you pick.

Record or type the entry, tap Seal it, choose one month, six months, one year, or a specific date. The entry turns into a locked card that shows the opening date and nothing else.

![The Seal it sheet in DailyVox: 1 month, 6 months, 1 year or pick a date, with the note that a sealed entry is hidden, not encrypted](/images/articles/dailyvox-time-capsule/seal-it-sheet.webp)

<img src="/images/articles/dailyvox-time-capsule/sealed-card.webp" alt="A sealed entry in the DailyVox Journal, shown as a locked card reading Sealed until 11 December 2027" width="720" loading="lazy" style="display:block;max-width:340px;width:100%;margin:1.5em auto" />

The button was the easy part. An app that reads your journal back to you is built to surface old entries, and a sealed one has to stay out of every one of those paths.

## the leak problem

A paper diary has one way to read an old page. You open it. DailyVox has ten.

Search finds entries by meaning. Ask answers questions from them. The Twin learns from them. Mood trends chart them, the weekly recap summarises them, "a week ago" and "on this day" resurface them, the widgets put them on your home screen, and share sends them somewhere else. The new Your year calendar colours a square for each day.

Every one of those is a door. Seal an entry tonight, and if one door stays open, the Twin quotes it back to you in March. The capsule is broken and you never opened it.

So sealing is not a flag that each screen checks on its own. It is one filter, on both platforms, that every surface reads entries through.

```
                    ┌─────────────────────┐
  entries store ──▶ │  sealed-until filter │ ──▶ search
                    └─────────────────────┘ ──▶ ask
                                            ──▶ twin
                                            ──▶ mood trends, weekly recap
                                            ──▶ "a week ago", "on this day"
                                            ──▶ share, widgets
                                            ──▶ your year
```

Adding a new surface later means it reads through the same filter or it gets nothing. That's the property I wanted. A per-screen check works until the eleventh screen, written by someone tired, forgets it.

## hidden, not encrypted

The sealed entry's words are stored like any other entry, on the phone. Sealing hides them. It does not encrypt them. The Seal it sheet says it before you tap: "anyone who can open your journal can open it."

I put that in the app in those words because the difference matters. Encryption is a claim about who can read the data. Sealing is a promise you made to yourself, and there's an Open early button behind a confirmation dialog for the night you need to break it. Calling that encryption would oversell it. The parts that do protect the data say so by name, an app lock behind Face ID or Touch ID and AES-256-GCM on backups.

## exports and backups

A sealed entry still has to survive leaving the phone, and the two kinds of export treat it differently.

```
format                      what a sealed entry looks like
──────────────────────────────────────────────────────────────
PDF, text, Markdown, CSV    "Sealed until <date>", the date only,
                            no words

JSON, encrypted backup      full content plus the opening date,
                            so a restore puts it back sealed
```

Readable exports are for reading, so they respect the seal. Backups are for restoring, so they carry everything, and the seal comes back with the entry.

One edge I'd rather say out loud than have someone find. A device still running an older version of the app doesn't know what a seal is, so it shows sealed entries as ordinary entries until it updates. If you sync to a second device, update both.

## opening morning

On the opening date the app sends a notification that morning, if you've already turned notifications on. Sealing never asks for notification permission. A journal that uses a sealed letter as the reason to get into your notifications has its priorities wrong.

With notifications or without, on the day the entry comes back on the Speak screen, above the record button, as a message from you. From then on it's an ordinary entry again.

<img src="/images/articles/dailyvox-time-capsule/opening-morning.webp" alt="The DailyVox Speak screen on opening morning, with a notification and the opened entry: a message from you, recorded 11 December 2026" width="720" loading="lazy" style="display:block;max-width:340px;width:100%;margin:1.5em auto" />

## what shipped with it

Two smaller things went out in the same release.

A one-tap mood check-in. It feeds Your year, a calendar with one square per day, coloured only by moods you chose: the day's check-in first, otherwise the mood on that day's latest entry. Suggested moods don't count, and sealed entries are left out, through the same filter.

<img src="/images/articles/dailyvox-time-capsule/your-year.webp" alt="Your year in DailyVox: a twelve-month grid with one square per day, coloured by the mood chosen that day" width="720" loading="lazy" style="display:block;max-width:340px;width:100%;margin:1.5em auto" />

A Privacy check page that shows where your data sits on the device. No account, no DailyVox server, iCloud sync off unless you turn it on, and the Android build doesn't request the internet permission at all.

## why I wanted this one

I've kept a diary for more than twenty years. The entries that matter most to me now are the ones I didn't reread for a long time. Read the next day, an entry is a note. Read years later, it's evidence.

An app that resurfaces everything all the time takes that distance away. Time Capsule gives it back for the entries where you want it, and the filter is what keeps the app from undoing it.

The full feature notes are on [getdailyvox.com](https://getdailyvox.com/blog/dailyvox-time-capsule). Seal something tonight and pick a date you'll have forgotten about.
