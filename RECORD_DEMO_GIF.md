# Record a demo GIF of the prototype

This creates a GIF of a user clicking through the v2 flow (homepage → Credit Karma notification → CCU → cash flow → … → envelope).

## 1. Install Playwright (one time)

From the `prototype/` folder:

```bash
npm install
npx playwright install chromium
```

## 2. Start the dev server

In one terminal:

```bash
npm run dev:network
# or: npm run dev
```

Note the port (e.g. 3030 or 3012).

## 3. Run the recorder

In another terminal, from the same folder:

```bash
npm run record-demo
```

If your app is on a different port:

```bash
BASE_URL=http://localhost:3012 npm run record-demo
```

## 4. Get the GIF

The script writes **`prototype-demo.gif`** in the `prototype/` folder. You can download or move it.

- If **ffmpeg** is installed, it’s used for the GIF (slightly better quality).
- Otherwise the script uses **gifenc** (Node) to build the GIF from the captured frames. No extra install needed.

Frames are also saved in **`.demo-frames/`** (frame01.png … frame08.png) if you want to edit or re-encode manually.

## Requirements

- **Playwright** (and Chromium) – installed via the steps above.
- **ffmpeg** (optional) – for building the GIF; otherwise gifenc is used.
