# Doomed Dave: how to run, stop and check everything

A stick figure called Dave has bad plans. This folder makes his videos, checks them and can post them.

**Posting is ON since 25 December 2026.** The posting job runs every 15 minutes and starts by itself when you sign in to the Mac. A daily job in the Claude app makes new videos, every night at about 3 AM.

Open Terminal in this folder before you use the commands below.

## Stop everything

```bash
node src/stop.mjs on
```

This blocks all posting at once. It also takes back Instagram, TikTok and Facebook posts that are still waiting.

One exception: a video already sent to YouTube cannot be taken back from here, because we only gave this system permission to upload. Open YouTube Studio and remove its schedule. Videos are sent at most 45 minutes before their time, so there are never many.

Start again:

```bash
node src/stop.mjs off
```

If you cannot use the commands, make an empty file called `STOP` in this folder. That blocks new posts too.

## Check

| What you want to know | Command |
|---|---|
| Is posting stopped or live? | `node src/stop.mjs status` |
| What goes where, and when? | `node src/publish.mjs plan 7` |
| What exactly will be posted? | `node src/publish.mjs dry caveman` |
| Do all accounts still work? (only looks) | `node src/check.mjs --accounts` |
| Are there enough credits and space? | `node src/check.mjs --need 400 --claude5h 30 --claudeweek 20` |
| Is a video good enough? | `node src/gate.mjs ocean` |
| Does the posting system work? (fake apps) | `node tests/publishing.mjs` |
| How are the videos doing right now? (only looks) | `node src/results.mjs show` |
| Does the results check work? (fake apps) | `node tests/results.mjs` |

For the credits check, type in your own Claude percentages. A job must not start when either one is 85 or higher, or not known.

Good to know: `records/posts.json` says what was posted, `records/credits.csv` says what the voice cost, and `records/gate/` holds each quality report.

## Make videos

```bash
node src/make.mjs caveman --budget 400
```

This opens every source, asks a separate Claude session to check the facts, makes the video and runs the quality gate. `--budget` is the most voice credits it may use per video. Voice that was already made is free. A video that passes joins the queue. After 3 failed versions it is skipped.

Finished videos are in `output/`. New topics and scripts are made by a Claude session that follows `prompts/make-video.md`.

## Go live (only when Tow says so)

1. Run `node src/check.mjs --accounts`. Everything must say "works".
2. In `config.json`, set live mode and the first moment that may be used. UK winter time is the same as `Z`:
   `{ "live": true, "start": "2026-12-27T00:00:00Z" }`
3. Send what is due in the next 45 minutes:

```bash
node src/publish.mjs tick --live
```

Without `--live` it only shows what it would do. Both switches are needed.

For the first post, watch all four apps. If something is wrong, use the stop command.

## Automatic work (all switched on)

**Posting job, every 15 minutes.** It uses no Claude and no credits. The Mac must be on, awake and online. This writes the job file but does not start it:

```bash
node src/schedule.mjs write
```

Switch it on:

```bash
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.doomeddave.posting.plist
```

Switch it off:

```bash
launchctl bootout gui/$(id -u)/com.doomeddave.posting
```

The job file is in `~/Library/LaunchAgents/`. If this folder moves, switch the job off, write the file again, copy it there and switch it on.

**Creative job, every night at about 3 AM.** A scheduled task in the Claude app, called "Doomed Dave: make new videos". It follows `prompts/daily-job.md`: it checks the limits, makes only what is missing for the next 7 days, and stops before a Claude limit is reached. It never posts. The Claude app must be open and the Mac on and online. To pause it, open Scheduled in the Claude app and switch the task off.

**Results check, every day at 9:05 AM.** It saves the numbers of every public post, and on Monday it sends one Telegram report. It only reads, and uses no Claude and no credits. If the Mac is off on Monday, the report comes on the next day it is on, up to Thursday. Videos are compared at about 2 days old. The best theme goes into `records/lessons.json`, and the creative job uses it when at least 8 Shorts can be compared and one theme is clearly ahead. Its job file is `com.doomeddave.results.plist` (write it with `node src/schedule.mjs write results`). Switch it off:

```bash
launchctl bootout gui/$(id -u)/com.doomeddave.results
```

**Times (UK).** Instagram 12:00 and 19:00. Facebook 13:00 and 18:00 (on Thursday the second one is at 20:00). YouTube and TikTok 16:00 and 19:00. Long videos: Sunday 10:00 and Thursday 18:00, with a clip on Facebook. Summer time is handled.

## What it does by itself

- A video is posted only if its quality check fits that exact file and text.
- A video whose last sentence is unfinished, or whose last word is not heard, is refused.
- A clear upload failure is tried 3 times, then skipped with a Telegram message.
- If it is not sure whether a post went out, it never sends it again. It asks you to look.
- Large files are deleted only after every app says the video is public. Only that video's files in `output/` are touched. If one app fails for good, the files stay.
- If no video is ready, the slot stays empty.

## Dates to remember

- About 15 January 2027: Claude must be signed in again on this Mac.
- 10 March 2027: decide about ElevenLabs. The free time ends about 25 March.
- 25 March 2027: Facebook access must be renewed.

## Keep safe

`.env` and `secrets/` hold the keys. They are not in the GitHub backup, and finished videos are not either. Before a commit, run `node src/check-staged.mjs`.
