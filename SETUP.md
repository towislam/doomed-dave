# Doomed Dave: setup progress

## Handles (reported by owner, 25 Dec 2026)
- [x] YouTube: @DoomedDaveYT (public page checked and live)
- [x] TikTok: @doomeddave (not checked)
- [x] Instagram: doomed.dave (confirmed by owner)
- [x] Profile picture uploaded to all three (owner's report)
- Note: @DoomedDave and @DoomedDaveShow on YouTube belong to other channels.

## 4.1 Computer (Mac)
- [x] Node.js 26.15, Python 3.14, FFmpeg 9.1 and Git 2.54 installed and checked
- [x] Enough free disk space (242 GB free)

## 4.2 ElevenLabs
- [x] Creator plan active: 0 of 131,000 credits used (25 Dec 2026); plan lists 121,000 a month
- [x] Commercial licence: listed under Starter, and Creator includes everything in Starter
- [x] Free for 3 months from 25 Dec 2026, so until about 25 Mar 2027 (owner's report; Billing page not checked). Then $22 a month if it renews.
- [ ] Warn owner by 10 Mar 2027 to decide: keep, change or cancel
- [x] Project API key made; owner was guided to limit it (Text to Speech, Voices, User) with a 110,000 credit cap
- [x] Key saved in .env
- [x] Test passed 25 Dec 2026: 21 voices listed, next invoice $0.00, no audio made

## 4.3 YouTube channel
- [x] New Google account just for Dave
- [x] 2-step verification on (owner's report, 25 Dec 2026)
- [x] Channel created as Doomed Dave
- [x] Phone verified on YouTube (owner's report)
- [x] Audience set to not made for kids (owner's report)

## 4.4 Google Cloud and YouTube API
- [x] Google Cloud project "Doomed Dave" made (owner's report); no billing added
- [x] YouTube Data API v3 and YouTube Analytics API enabled (owner's report); free trial declined, not needed
- [x] Sign-in set up as "Personal" (only Dave's account; no 7-day expiry, no app verification)
- [x] Desktop app OAuth client file saved in secrets/ and ignored by Git
- [x] Both YouTube APIs enabled again in the new project personal-mode-app (Google would not allow Personal mode on the first project)
- [ ] Old "Doomed Dave" cloud project: unused, owner may delete it once everything works
- [x] Signed in, read-only test passed 25 Dec 2026: Doomed Dave (@doomeddaveyt), 0 videos, long uploads allowed, analytics works, no sign-in time limit reported
- [x] Owner confirmed the channel name
- [x] Audit for public posting: NOT NEEDED. Google removed the private-only lock on 2 Nov 2026 (this replaces the handover's audit step)
  - Source: https://developers.google.com/youtube/v3/revision_history
  - Recheck this before going live
- RULE: uploads now default to PUBLIC if no privacy is set. Always set "private" explicitly until the owner says go live

## 4.5 AI for daily scripts
- [x] Checked 25 Dec 2026: Claude Pro plan; usage credits are ON with a $40 monthly limit ($0.67 used)
- [x] Checked Claude's docs: scheduled tasks are an official feature and use the plan's normal limits. Local tasks need the Mac awake and the Claude app open
- [x] Decided 25 Dec 2026: use the Claude Pro plan, no paid API key
- [x] Usage credits: owner lowered the monthly limit from $40 to $20 (25 Dec 2026)
- [ ] Claude Code sign-in on this Mac ends about 15 Jan 2027: renew it or set up a longer one before automation

## 4.6 Where it runs
- [x] This Mac (free). It may be locked, but must stay on, awake, logged in and with the Claude app open
- [x] Alerts by Telegram: bot @doomeddave_alerts_bot connected, test message sent 25 Dec 2026

## Owner's rule: keep this Mac's storage free
The Mac is also used for ORVELL Studio, which needs lots of space.
- After a video is posted successfully, delete its large files (video, frames, audio, temporary files).
- Keep only small text records: scripts, sources, licences and the list of posted topics.
- Delete only Doomed Dave files. Never touch ORVELL Studio or anything else.
- Never delete a video before its upload is confirmed.

## Posting schedule (owner's decision, 25 Dec 2026; replaces earlier versions)
- 2 Shorts a day, the same ones on YouTube, Instagram and TikTok (Instagram and TikTok join in stage F)
- 2 long YouTube videos a week
- Voice: Callum (owner listened and approved, 25 Dec 2026). Eleven v4 for long videos, Eleven v4 Turbo (half price) for Shorts
- Voice estimate per month: 84,000-109,000 credits (cap 110,000). Measure real use in the pilot
- Runs on this Mac at any time (owner's decision). Default to night, and catch up later if a run was missed

## Backup
- [x] Private GitHub repository towislam/doomed-dave: code, checklist and notes only
- Never backed up there: .env, secrets/ and finished videos

## Stage
- Stage A (accounts) finished 25 Dec 2026. Now in stage B (discuss). No scripts, voices, animation or videos until the owner types START BUILDING.

## 4.7 Instagram and TikTok (moved forward by the owner, 25 Dec 2026)
- [x] Instagram switched to a Creator account (owner's report)
- [x] Facebook Page "Doomed Dave" made (owner's report)
- [x] Facebook Page connected through Meta's official API, read-only test passed 25 Dec 2026, long-lived Page token saved
- [x] Privacy page published: https://towislam.github.io/dave-publisher-privacy/ (public repository towislam/dave-publisher-privacy)
- [x] Facebook app "Dave Publisher" set to Live (owner's report; confirm with the first post that the public can see it)
- [ ] Facebook data access ends 25 Mar 2027: renew before then
- [x] Free Buffer account made, Instagram and TikTok connected (owner's report)
- [x] Buffer API key saved in .env
- [x] Read-only test passed: TikTok doomeddave and Instagram doomed.dave listed, nothing posted

## Social media profiles (25 Dec 2026)
- [x] YouTube: name, description, links, picture and banner (checked from the owner's screenshots)
- [x] Instagram, TikTok and Facebook Page (owner's report, no screenshots seen)
