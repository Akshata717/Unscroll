# Unscroll

Stay connected, not constantly scrolling. Unscroll is a Chrome extension that blocks short-form video on YouTube, Instagram, and TikTok, so you can still use the sites without getting pulled into endless feeds.




<img width="800" height="475" alt="ScreenRecording2026-12-23211419-ezgif com-optimize" src="https://github.com/user-attachments/assets/dc7319bd-4a07-49cc-9ec6-ef3b6a74b856" />





## Features

- Blocks YouTube Shorts, Instagram Reels, and TikTok with a full-page "Not this time." screen
- Per-site toggles in a popup, so you choose what gets blocked
- Changes apply live across open tabs, no refresh needed
- Everything else on each site (like regular YouTube videos) keeps working
- Videos are paused behind the block screen so nothing plays in the background

## Install

1. Clone this repo: `git clone https://github.com/[your-username]/unscroll.git`
2. Open `chrome://extensions` in Chrome
3. Turn on **Developer mode** (top right)
4. Click **Load unpacked** and select the `unscroll` folder
5. Pin the Unscroll icon and open the popup to choose what to block

## How it works

- **Manifest V3** extension with one content script per site (`content/youtube.js`, `content/instagram.js`, `content/tiktok.js`)
- The popup saves each toggle to `chrome.storage.local`. Content scripts listen with `chrome.storage.onChanged`, so toggling a site takes effect immediately.
- When a blocked page is detected, the script injects a full-screen overlay and pauses any playing video behind it.

| Site | What gets blocked | How it detects it |
|------|-------------------|-------------------|
| YouTube | `/shorts/` pages | Listens for YouTube's `yt-navigate-finish` event |
| Instagram | Paths containing `/reel` | Polls the URL every 500ms |
| TikTok | The whole site | Overlay stays up and autoplaying videos are repeatedly paused |

## Challenges

**Instagram is a single-page app.** Clicking from the feed to Reels doesn't reload the page, and Instagram has no navigation event to listen for, so the script wouldn't run when navigating. I fixed it by matching the whole site in the manifest and checking `location.pathname` on a short interval.

**Host-site CSS leaked into the overlay.** TikTok and Instagram's global styles changed the heading sizes, line heights, fonts, and box sizing of my block screen. I fixed it by setting those properties explicitly as inline styles on every element, so the overlay looks the same on all three sites.

## Roadmap

- [ ] Daily time budget: allow a set amount of short-form time per day before blocking
- [ ] Move the duplicated overlay code into a shared file
- [ ] Add tests
- [ ] Publish to the Chrome Web Store

## Tech

JavaScript, HTML/CSS, Chrome Extension APIs, Manifest V3

## License

MIT
