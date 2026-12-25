# Handover: Doomed Dave (automated YouTube channel)

Prepared 25 December 2026 for Claude Code. This replaces all earlier versions,
including the map, history and drama plans. Nothing has been built yet.

## 1. Order of work: read this first

| Stage | What happens | Moves on when |
|---|---|---|
| A. Connect accounts | Guide the owner through setup, one step at a time | Sections 4.1 to 4.6 are ticked or marked "waiting" |
| B. Discuss | Agree the character, style, scripts and running costs | The owner types **START BUILDING** |
| C. Pilot | 5 Shorts and 1 long video, made locally | The owner likes them |
| D. Automate | Full pipeline, quality checks, private uploads | It runs 7 days without help |
| E. Go live | Public posting on YouTube | Google's audit has passed and the owner says go |
| F. Expand | Add Instagram, then TikTok | YouTube posting is stable |

**Start at stage A.** The name is settled: Doomed Dave. On 25 December 2026 the
owner checked that the handle was free on YouTube, Instagram and TikTok. Do not
suggest other names. Ask whether he has claimed all three yet. If not, have him do
that first.

Until the owner types START BUILDING, do not write scripts, generate voices, draw
animation or make any video.

In stage A you may create only `.gitignore`, `.env.example`, `SETUP.md` (the
progress checklist) and small connection-test scripts.

## 2. The project

- **Owner:** Tow. Use simple language and short replies.
- **Goal:** gain views and subscribers fast with videos people watch to the end.
- **Requirements:** faceless, fully automated, almost free to run, ElevenLabs
  voice, built with Claude Code. No camera, screen recording, manual editing or
  daily tasks.
- **Channel name:** Doomed Dave. Handle: `@DoomedDave` on YouTube, `doomeddave` on
  Instagram and TikTok.
- **Bio:** "How long would YOU survive? Dave never lasts long." Add "New disasters
  every day" once daily posting starts.
- **Idea:** Dave, an unlucky stick figure, lands somewhere deadly in each
  video. A clock shows how long he, and the viewer, would last.
- **Planned output:** 2 Shorts a day (30-45 seconds) and 2 long videos a week
  (8-10 minutes).

"How long would you survive?" is the question behind every video and can be used
as the tagline.

## 3. How to guide the owner in stage A

- One step at a time. Say what to click, then wait for him to say it is done.
- Say in one line why each step is needed.
- Check the official docs before each step, because menus change.
- Ask first whether he uses Windows, Mac or Linux, and what is already set up.
- Tell him before any step that could cost money. Do not add billing or a paid
  plan without his clear yes.
- He signs in, accepts terms and presses consent buttons himself.
- After each account, run a small read-only test and tick it off in `SETUP.md`.
- If a step fails, fix it before moving on.

**Key safety**

- Never ask him to paste a key, password or code into the chat.
- Create `.env.example` with empty names. He copies it to `.env` and pastes the
  keys in with his own text editor.
- Never open, print or log `.env`. Test scripts load it and report only "works"
  or "failed".
- Put `.env`, OAuth client files and token files in `.gitignore` before any key
  is added.
- If a key is ever exposed, have him delete it and make a new one.

## 4. Accounts to connect, in this order

### 4.1 Computer
- [ ] Node.js, Python, FFmpeg and Git installed and checked
- [ ] Enough free disk space for video files

### 4.2 ElevenLabs
- [ ] Creator plan is active (he has it free for 3 months)
- [ ] He has checked monthly credits, commercial licence, end date and whether it
      renews automatically
- [ ] New API key made for this project only, limited to the features needed,
      with a monthly credit limit of 110,000
- [ ] Key saved in `.env`
- [ ] Test: list the available voices. Do not generate audio.

### 4.3 YouTube channel
- [ ] New Google account just for Doomed Dave, with 2-step verification on
- [ ] New channel created as Doomed Dave with `@DoomedDave`, separate from any personal channel
- [ ] Phone verified, for custom thumbnails and longer uploads
- [ ] Channel audience set correctly. The plan is general audience, not made for
      kids, so scripts and design must really match that.

### 4.4 Google Cloud and YouTube API
- [ ] New Google Cloud project for this channel
- [ ] YouTube Data API v3 and YouTube Analytics API enabled
- [ ] OAuth consent screen set up, with his account as a test user
- [ ] OAuth client of type "Desktop app" created and its file saved in the
      project folder, ignored by Git
- [ ] He signs in and picks the **new** channel, not a personal one
- [ ] Ask only for the access needed: upload, read channel, read analytics
- [ ] Test: show the connected channel's name so he can confirm it. Upload
      nothing.

Know before you start:

- While the Google app is in "Testing" with external users, its sign-in expires
  after 7 days. Explain this, then check the current rules for moving it to
  "In production".
- Uploads from an unaudited API project are locked to private. Public automatic
  posting needs Google's audit. Do not try to get around this.
- Prepare the audit form with him, but submit it only when there is a working
  uploader to describe. Mark it "waiting" for now.

### 4.5 AI for daily scripts
- [ ] Decide how scripts are written when nobody is at the computer: his Claude
      plan or a paid API key
- [ ] Check Claude's current docs for what his plan allows for scheduled,
      unattended use, and tell him the limits
- [ ] If an API key is needed, agree a monthly spending cap first

### 4.6 Where it runs
- [ ] Choose his own always-on computer (cheapest) or a small cloud server (paid)
- [ ] Choose how it alerts him when something fails, such as email

When 4.1 to 4.6 are finished, show the full checklist with what works, what is waiting and what
costs money. Then begin stage B.

### 4.7 Instagram and TikTok (stage F, not now)
- [ ] `doomeddave` accounts claimed on both apps. Claim them now, but connect them
      only in stage F.
- [ ] Instagram switched to a professional (Creator) account and connected through Meta's
      official API. An app that serves only his own account should need Standard
      Access, not full review. Check the current docs.
- [ ] TikTok route chosen. Posts from an unaudited app stay private, and TikTok
      reportedly rejects apps made for personal use. Compare already-approved
      scheduling services, and get his yes before any paid plan.
- [ ] Test each connection without publishing anything

Do not let this section delay the YouTube setup.

## 5. Topics for stage B

1. Dave: look, personality, catchphrase and running jokes
2. Visual style, and how it differs from other stick-figure channels
3. Voice choice. Agree the credit cost before generating samples.
4. First 20 topics
5. Script structure and humour
6. Thumbnail style and channel art
7. Total monthly cost

Recommend one option each time, say why, and be honest about weak ideas. End with
a summary of decisions and a build plan, then wait for START BUILDING.

## 6. Why this niche

Figures are from third-party pages, checked November-December 2026. They describe
winners, not typical results.

- Ink Explainer: about 177,000 subscribers from 22 videos
- Mack: about 95,000. Axen: about 66,000. Both started in spring 2026.
- All three post long videos only, so **long videos matter most**.
- Semigenius, a daily cartoon comedy: 302,000 subscribers at 52 days old
- Warning: the same question got 19 million views on one channel and 429,000 on
  another. Topic alone is not enough.

Many people can use the same tools, so character, jokes and scripts must be
better than rivals'. Do not copy their characters, titles or scripts.

## 7. Content rules

- Danger on screen in the first second, already moving.
- "You" in the first line.
- A survival clock, rising trouble, at least one joke and a surprising ending.
- Each Short works alone. Some lead to a long video.
- Facts come from saved sources. Say when something is an estimate.
- Mix settings: ancient life, deep sea, space, wild places, disasters.
- Keep it cartoonish, with no gore.
- Never cover suicide, self-harm, eating disorders, drugs, dangerous challenges
  or medical advice. Do not show anything a viewer could copy and get hurt.
- No real living people. No copyrighted characters.

Example topics: one day as a caveman, the bottom of the ocean, Mars without a
suit, the Titanic, inside a tornado, lost in the Sahara.

## 8. Pipeline for stage D

1. Topic finder, scored on curiosity, demand and distance from past videos
2. Research, with a list of claims tied to sources
3. Script in Dave's world
4. Separate fact check
5. ElevenLabs voice with word timings, cached so nothing is paid for twice
6. Animation drawn in code (Remotion or similar), captions and sound effects
7. Thumbnail, title and description
8. Quality gate
9. Schedule and upload to YouTube, later Instagram and TikTok, with required labels
10. Analytics that guide the next topics

Open-source starting points to review, not to trust blindly. Check the code and
licence first: `deenukhan/stick-figure-shorts`,
`hassancs91/claude-faceless-shorts-creator`.

**Quality gate.** Reject a video if a claim has no source, the script or
structure is too close to an earlier one, the opening is slow, the audio or
captions are wrong, a frame is blank or broken, or an asset has no recorded
licence. Retry a set number of times, then skip. Never post a failed video to
fill a slot.

Also keep about 7 days of finished videos in reserve, send alerts on failure, and
provide one switch that stops all posting.

## 9. Platform rules

### YouTube

- AI and animation are allowed. Templated, repetitive or mass-produced content is
  not monetised, and YouTube judges the whole channel. A hands-off channel
  carries a real risk that checks can lower but not remove. Leave room for an
  optional one-tap approval, off by default.
- Default API limit: 100 uploads a day, far more than needed.
- Check the current rules on AI disclosure before going live.

| Full ad revenue needs | Until 31 Jan 2027 | From 1 Feb 2027 (new applicants) |
|---|---|---|
| Subscribers | 1,000 | 1,000 |
| Long watch hours, 365 days | 4,000 | 8,000 |
| or Shorts views, 90 days | 10 million | 20 million |

Shorts pay very little, and their watch time does not count towards watch hours.

### Instagram and TikTok

- Launch order: YouTube, then Instagram, then TikTok.
- Post the same voiced Shorts there. **The owner does not want silent versions.**
- Reuse the finished audio, so these posts cost no extra voice credits.
- Export clean files with no other app's watermark.

**AI labels.** The owner would like no AI labels. Keep them to what each app
requires, but always apply a required one:

| App | Voiced cartoon Shorts |
|---|---|
| YouTube | Clearly animated content does not need disclosure. Recheck the rule. |
| Instagram | Label required: Meta lists reels with a realistic AI voiceover |
| TikTok | Label required for realistic AI audio. Treat Dave's narrator as covered unless TikTok's current rules clearly say otherwise. |

Apps may also add labels themselves. Never strip metadata, disguise AI use or try
to avoid detection. Check that the chosen posting route can set the label
automatically. If it cannot, tell the owner before using it.

## 10. Voice budget

Creator normally gives 121,000 credits a month and costs $22 after the free
period. About 1,000 characters is 1 minute. The standard voice uses about 1
credit per character, and Flash about 0.5.

| Use | Voice time | Standard | Flash |
|---|---|---|---|
| Pilot (5 Shorts, 1 long) | about 11-14 min | 11,000-14,000 | 5,500-7,000 |
| Full schedule, per month | about 100-130 min | 100,000-130,000 | 50,000-65,000 |

At full schedule, use standard for long videos and Flash for Shorts. Stop at
110,000 credits a month. Warn him 14 days before the free period ends.

## 11. Pilot, after START BUILDING

- 5 Shorts in different settings, 1080x1920
- 1 long video: "Could you survive one day as a caveman?", 1920x1080
- Thumbnail, titles, descriptions, sources and credits used

Show a 20-second sample of the character and voice before spending credits on the
rest. Do not upload anything in the pilot.

## Sources

- Instagram AI labels: https://help.instagram.com/761121959519495
- Instagram publishing API: https://developers.facebook.com/docs/instagram-platform/content-publishing/
- TikTok AI content rules: https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content
- TikTok posting API: https://developers.tiktok.com/doc/content-posting-api-get-started
- YouTube AI disclosure: https://support.google.com/youtube/answer/14328491
- YouTube monetisation policy: https://support.google.com/youtube/answer/1311392
- Partner Program thresholds: https://support.google.com/youtube/answer/72851
- 2027 change: https://blog.youtube/news-and-events/youTube-partner-program-updates-2027-new-opportunities-earn
- Upload rules: https://developers.google.com/youtube/v3/docs/videos/insert
- API limits: https://developers.google.com/youtube/v3/determine_quota_cost
- Google app status and sign-in expiry: https://support.google.com/cloud/answer/15549945
- Made for kids: https://support.google.com/youtube/answer/9528076
- ElevenLabs API keys: https://elevenlabs.io/docs/overview/administration/workspaces/api-keys
- Stick-figure channels: https://shortscrafter.com/blog/stick-figure-animation-ideas
- New channel data: https://nichelix.com/youtube-niche-ideas
