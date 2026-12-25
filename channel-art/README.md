# Channel art

| File | Where it goes | Size |
|---|---|---|
| `youtube-banner.png` | YouTube Studio > Customisation > Banner image | 2560 x 1440 |
| `facebook-cover.png` | Facebook Page > Edit cover photo | 1920 x 1080 |

Bio for all apps: "How long would YOU survive? Dave has a plan. It's a bad plan."

Dave and the text sit inside the areas that every device shows, checked on 25 Dec 2026:
- YouTube: the middle 1544 x 423 pixels (https://support.google.com/youtube/answer/10456525)
- Facebook: computers show 16:9, phones a wider 2.4:1 cut, and the profile picture covers the left side (https://www.facebook.com/help/125379114252045)

To redraw: `node src/make-banner.mjs`. Add `--guides` to see the safe areas (saved in `tmp/`).
