# Doomed Dave: stage B decisions

## 1. Dave (agreed 25 Dec 2026)
- Personality: a cheerful optimist, always sure he'll be fine. He makes one terrible decision, then panics.
- Catchphrase: "Dave has a plan." The plan is always bad.
- Look: as in the profile picture. Big round head, three hairs, uneven eyes, stick body.
- Running jokes: the survival clock loses time when he does something stupid; he always brings one useless item; he is back next video as if nothing happened.
- Voice: Callum.

## 2. Visual style (agreed 25 Dec 2026): "bold and bright"
- Thick black lines, flat colours, one strong colour per danger. Dave always stays white.
- Survival clock always visible: a ring at the top in Shorts, a corner clock in long videos. A chunk snaps off when Dave does something stupid.
- Picture changes every 2-3 seconds. Quick zooms, shakes and panic close-ups.
- Big captions, a few words at a time, key word in colour.
- Every video needs its own setting, danger and jokes, not only a new colour (add to the quality gate).

## 3. Voice (agreed 25 Dec 2026)
- Callum. Eleven v4 for long videos, Eleven v4 Turbo for Shorts.
- Callum narrates; Dave himself only makes noises and uses speech bubbles (suggested to the owner, no objection).

## 4. First 20 topics (agreed 25 Dec 2026)
- Long: one day as a caveman (pilot); the Titanic's last night; lost in the Sahara for a week; first night alone on Mars.
- Shorts, space: Mars without a suit (pilot); falling into Jupiter; one minute on Venus.
- Shorts, water: bottom of the ocean (pilot); the Titanic's icy water; a river full of piranhas.
- Shorts, wild places: Antarctica in pyjamas; top of Everest in a T-shirt; stuck in quicksand (pilot).
- Shorts, history: Pompeii in 79 AD (pilot); a Roman gladiator fight; London in the Black Death; a week on a pirate ship.
- Shorts, disasters: inside a tornado (pilot); caught in an avalanche; the day the dinosaurs died.
- Check demand and facts before making each one. The joke is Dave's bad plan, never real victims.
- Avoid black holes and gravity switching off: @DoomedDaveShow has done both.

## 5. Script structure and humour (agreed 25 Dec 2026)
- Shorts, 30-45 seconds: 0-2 danger already happening and "you" in the first line, no intro; 2-8 clock starts; 8-15 "Dave has a plan"; 15-32 worse in 2-3 steps, each with a real fact; last 5 a surprise. Always finish the last sentence: an ending that stops halfway to loop into the first line looks like a cut-off video (owner, 25 Dec 2026).
- Long, 8-10 minutes: 5-6 problems, each costing clock time. The clock can go up when Dave gets something right. Each part ends on a new problem. End with Dave's time and "Would you beat Dave?"
- Callum stays calm and serious while Dave falls apart. Short sentences, simple words.
- At least one joke per Short, about one every 20-30 seconds in long videos. No gore; cut to a funny ending.
- Dave survives about 1 time in 5.
- Every claim has a saved source; estimates are called estimates.
- To win subscribers (owner, 26 Dec 2026): about 1 in 3 new videos ends with one funny line to follow Dave, and new Shorts belong to a series such as "Dave in Space". Finished videos stay as they are. Details in `prompts/make-video.md`.

### Clear Shorts (owner, 2 Jan 2027; replaces the Short structure above)
- The owner reported that viewers did not understand the videos. Measured: the newest Shorts had about 140 words at about 190 words a minute (the first ones about 110 to 125), several side stories, and a clock that went up and down. A stranger test gave them 3 to 6 out of 10.
- New Shorts: one question everybody would ask, one answer, in order of time, 65 to 110 words, calm voice, whole phrases in the captions, one main place, a clock only when the story gives a time. The gate therefore accepts a clear Short without a clock since 2 Jan 2027; every other video still needs one. On 2 Jan 2027 the owner said: change all 11 waiting Shorts, post only the new style. Details in `prompts/make-video.md`. First one: `videos/lava`.
- Before a Short is made, a fresh Claude session hears only the words and must retell them correctly. If it cannot, the Short is not made.
- Not proven yet that this brings more views. Compare the first 10 with the older ones at the same age.

## 6. Thumbnails, titles and channel art (agreed 25 Dec 2026)
- Thumbnail: Dave's panicked face on one side, the danger huge on the other, the survival time in large numbers with the red clock ring. Only a time that really appears in the video.
- Titles: short, about the viewer, with several styles in rotation.
- Banner: Dave walking happily with his umbrella, a shark, volcano, tornado and T. rex behind him. "How long would YOU survive?"
- Bio: "How long would YOU survive? Dave has a plan. It's a bad plan." Give the owner the banner and bio together during the build.

## 7. Monthly cost
- Until about 25 Mar 2027: $0 extra. After that: ElevenLabs $22 a month if kept.
- Claude: normal Pro price, plus at most $20 a month in usage credits if limits are passed.
- YouTube, Google Cloud, Telegram, GitHub and this Mac: free.
- Any paid tool needs the owner's yes first.

## Build plan (starts only when the owner types START BUILDING)
Owner's changes, 25 Dec 2026: videos go live (public), the owner does not want to review them, and every Short is posted to YouTube, Instagram, TikTok and Facebook (times in section 10). Replaces the handover's private week and its YouTube-first order.
1. Build the character, animation, voice and quality gate. Check a 20-second sample against the gate first, before spending more credits.
2. Make the first videos: 5 Shorts (ocean, Mars, Pompeii, tornado, quicksand) and 1 long video (caveman).
3. Connect Instagram and TikTok through Buffer's free plan (see below).
4. A video is published only if it passes every quality check. A failed video is retried, then skipped, never posted.
5. Stop switch, Telegram alerts and clean-up are working before the first public post.

## 8. Instagram and TikTok route (checked 25 Dec 2026)
- TikTok refuses apps made only for someone's own account, and posts from unapproved apps stay private. So use Buffer, an already approved service.
- Buffer free plan: $0, 3 channels, 10 queued posts per channel, API access for own scripts. We need 2 channels and 3 posts a day each.
- Its API has an AI-generated label for both TikTok and Instagram. Instagram and Facebook: off since 27 Dec 2026 (owner's decision, after hearing the risk). Meta's rules (updated 2 Dec 2026) exempt cartoons and animations but require a label for realistic-sounding AI audio, and do not say which applies to a cartoon with an AI voice. The risk is that posts, or the whole account, stop being recommended. If Meta gives any warning, switch the label back on in `AI_LABEL` in `src/apps.mjs`, and add it to the posts Meta names. Dave cannot see Meta's warnings: the owner has to pass them on.
- TikTok: off since 27 Dec 2026 (owner's wish). TikTok's Creator Academy (updated 26 Sep 2026) says no disclosure is needed for artistic styles or a generic text-to-speech voice; its help page only encourages it. A realistic scene or a voice like a real, known person would need the label again. Never claim that Dave is made without AI, and answer honestly if someone asks. TikTok also says the label does not change reach, so do not expect this to fix the views.
- Instagram must be a Creator or business account for automatic Reels.
- To test: automatic posting to a personal TikTok account. Buffer's own pages disagree on this.
- Same publish time everywhere: YouTube scheduled publishing plus Buffer's scheduled time.

## 9. Facebook Page (added by the owner, 25 Dec 2026)
- Every Short also goes to a Doomed Dave Facebook Page at the same time as the other apps.
- Do not rely on Instagram's auto-share: it is not confirmed to work for videos posted by a program. Keep it off, to avoid double posts.
- Buffer can post Reels to a Page, but its API has no AI label for Facebook. Meta's own API does (is_ai_generated), so plan to use that. Not tested yet; check access rules and that posts are public.

## 10. Posting times (owner's decision, 25 Dec 2026; replaces "all apps at the same time")
All times are UK time (Europe/London, so they follow the clock changes).

| App | Short 1 | Short 2 | Short 3 (from 27 Dec 2026) |
|---|---|---|---|
| Instagram | 12 PM | 7 PM | 9:30 PM |
| Facebook | 1 PM | 6 PM | 9 AM, Sunday 8 AM |
| YouTube | 4 PM | 7 PM | 9 PM |
| TikTok | 4 PM | 7 PM | 10 PM |

- Short 3 was asked for by the owner on 27 Dec 2026. Its times come from Buffer (posts worldwide, local time) and Sprout Social (UK engagement), checked that day. The studies disagree and do not measure Reels apart, so these are starting points for our own results. Short 3 stays at least 2 hours from every other post on the same app; that is why Facebook is 8 AM on Sundays (its clip is at 10 AM).

- Long videos: YouTube, Sunday 10 AM and Thursday 6 PM. Facebook gets a clip at the same times (see below).
- Thursday 6 PM clashes on Facebook with Short 2. Agreed: that one Short moves to 8 PM on Thursdays.
- Dave may change the times himself if other times get more views and followers. Agreed limits: use the owner's times for the first 2 weeks (owner's choice), then change one time at a time, only on real results, between 8 AM and 10 PM, and tell the owner on Telegram.
- Everything must be finished and checked before its first posting time.
- Long videos on Facebook (agreed): post a vertical clip of up to 90 seconds as a Reel, pointing to the full video on YouTube. The original reason was that no AI label is documented for longer Page videos; the label has been off since 27 Dec 2026 (section 8).

### Parts in order (owner, 31 Dec 2026)
- Never post part 2 of a series before part 1, on any app. `inOrder` in `src/publish.mjs` checks this for every Short. If only a wrong part is ready, the slot stays empty.

### Shorts cut from the long videos (owner, 29 Dec 2026)
- Every long video gives 5 cuts (`format: "cut"`, `from: "<long id>"`), one a day on all four apps, starting the day after it. They come on top of the 3 new Shorts. Monday, Tuesday and Friday have two, each from a different long video.
- UK times: YouTube and TikTok 1 PM, Instagram 4 PM, Facebook 9 PM (Thursday 10 PM). The second one: YouTube 11 AM, TikTok 10 AM, Instagram 2 PM, Facebook 3:30 PM. Chosen only to stay 2 hours from every other post, not proven best.
- On 12 Jan 2027 `src/results.mjs` compares them with the new Shorts and tells the owner on Telegram if they help or hurt. Nothing is changed without the owner.

## 11. Captions and hashtags (agreed 25 Dec 2026)
- Dave writes the text for every video, separately for each app. No copy-paste between apps.
- YouTube: title, short description, a few hashtags. No sources, links or "our estimate" notes in any post (owner, 25 Dec 2026). The sources stay on file and go to the owner on Telegram with the links. Short safety lines stay. Shorts that match a long video point to it.
- Instagram, TikTok, Facebook: a short, funny caption that starts with a hook, one question for comments, 3-5 hashtags that really fit the video.
- No misleading hashtags, no begging for likes, no repeated hashtag block on every post.
- The quality gate checks spelling, length limits, and facts.
- Only `tests/publishing.mjs` and `tests/results.mjs` are automatic tests. The other files in `tests/` are one-time set-up helpers: `youtube.mjs` opens a sign-in page and `telegram.mjs` sends the owner a message. Never run the whole folder.
