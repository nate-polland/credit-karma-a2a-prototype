# Publish to a shareable URL

Two ways to get a link you can send to coworkers.

---

## Option A: Permanent URL (Vercel) — recommended

**Result:** A link like `https://your-project.vercel.app/v2` that works 24/7. No need to keep your laptop on.

### 1. Log in to Vercel (one time)

```bash
cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
npx vercel login
```

Open the URL it prints and complete the login in your browser.

### 2. Deploy

```bash
npx vercel --prod
```

- First time: it will ask to link to a new project; accept the defaults (or name the project).
- It builds and deploys, then prints your **production URL** (e.g. `https://credit-karma-a2a-prototype-xxx.vercel.app`).

### 3. Share with coworkers

- **V2 flow:** `https://your-project.vercel.app/v2`
- **Main flow:** `https://your-project.vercel.app/`

Optional: add a password in [Vercel Dashboard](https://vercel.com) → your project → **Settings** → **Environment Variables** → add `NEXT_PUBLIC_PROTOTYPE_PASSWORD` → **Redeploy**. Then share the URL + password.

### 4. Update later

After you change the code, run again from the prototype folder:

```bash
npx vercel --prod
```

Same URL; new version.

---

## Option B: Temporary URL (tunnel) — no account

**Result:** A link that works only while your laptop is on and both commands are running.

### Terminal 1 — start the app

```bash
cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
npm run dev
```

Note the port (e.g. 3012).

### Terminal 2 — start the tunnel

```bash
cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
SHARE_PORT=3012 npm run share
```

(Use the same port as in Terminal 1.)

It will print a shareable link (e.g. `https://xxx.loca.lt`). Send that to coworkers. When you press Ctrl+C in either terminal, the link stops working.
