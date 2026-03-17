# I don’t know how to deploy — how do I share this?

Here are the easiest options, from no setup to “ask someone.”

---

## Do I need my laptop open?

| Option | Laptop must be on? |
|--------|--------------------|
| Screen share, network link, or tunnel (`npm run share` / ngrok) | **Yes.** The app or tunnel runs on your machine. Close the laptop → link stops. |
| **Deployed link** (Vercel, Netlify, GitHub Pages, or internal host) | **No.** The app runs on their servers. Share a link that works 24/7. |

**Want a link that works when your laptop is closed?** → Deploy once (see **[Links that work without your laptop](#4-links-that-work-without-your-laptop)** below or **[DEPLOY.md](./DEPLOY.md)**).

---

## 1. Share your screen (easiest, no link)

**When:** You just need to show it to someone in a call.

**What you do:**  
On your laptop, in the prototype folder, run:

```bash
npm run dev
```

Open the URL it prints (e.g. http://localhost:3013). Share your screen in Zoom/Meet and walk through the prototype. No deployment, no link to send.

---

## 2. Get a temporary link with a tunnel (no internal platform)

**When:** You want to send a link so a coworker can open it in their browser (e.g. same VPN or internal network).

**What you do:**

1. On your laptop, start the app:
   ```bash
   cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
   npm run dev
   ```
2. In a **second terminal**, run a tunnel so your laptop gets a URL. Pick one you have (or can install):

   **ngrok** (common, free tier):
   ```bash
   ngrok http 3000
   ```
   (If your dev server is on 3013, use `ngrok http 3013`.)

   **Cloudflare Tunnel** (also free):
   ```bash
   cloudflared tunnel --url http://localhost:3000
   ```

   **This repo’s tunnel script** (uses localtunnel, no install):
   ```bash
   npm run share
   ```
   Use the same port as your dev server (e.g. set `SHARE_PORT=3013` if that’s what `npm run dev` picked).

3. Send the **https://…** link it prints to your coworker.  
4. While they’re using it, keep both the dev server and the tunnel running. When you close them, the link stops working.

**Note:** Your laptop must stay on and connected. This is for quick sharing, not 24/7 hosting.

---

## 3. Ask your team (best for “run it properly” inside CK)

**When:** You want it hosted so people can open a link anytime without you running anything.

**What you do:**  
Send something like this to a teammate or the team that runs internal apps (e.g. platform, DevOps, or “the people who deploy our tools”):

> I have a small Next.js prototype in **code.corp.creditkarma.com/nate-polland-ck/3.16-oai-onsite-prototype**. I’d like a few people to be able to open it in a browser (ideally with a password). Is there a standard way we run apps like this (Docker, internal host, etc.)? There’s a **Dockerfile** and a **DEPLOY_INTERNAL.md** in the repo with build/run instructions.

They can use the Dockerfile or the Node steps in **DEPLOY_INTERNAL.md**; you don’t have to learn Docker or pipelines yourself.

---

## 4. Links that work without your laptop

**When:** You want to send a link that still works when your laptop is closed or offline.

**What you do:** Deploy the prototype once to a host that’s always on. After that, the URL is permanent (until you delete the project).

| Host | Best for | How |
|------|----------|-----|
| **Vercel** | Quick, free, password-protected public link | **[DEPLOY.md](./DEPLOY.md)** — push to Git, import in Vercel, set password in env, share URL. |
| **Netlify** | Same idea as Vercel | Import repo, set build to `npm run build` and publish directory to Next.js output; add `NEXT_PUBLIC_PROTOTYPE_PASSWORD` in env. |
| **GitHub Pages** | Free static host | Repo root has **GITHUB_PAGES_SETUP.md**; workflow builds this prototype and deploys on push. |
| **Internal (Docker / your team)** | Inside your company only | **DEPLOY_INTERNAL.md** + ask your team (see section 3 above). |

Once deployed, you get a URL like `https://your-project.vercel.app`. Share that and (if you set one) the password. No need to keep your laptop on.

---

## 5. If you’re told “we use [X]” (e.g. Jenkins, internal K8s, “our app portal”)

Reply with: “The repo has a **Dockerfile** and **DEPLOY_INTERNAL.md** with build and run commands. Can you hook the repo up to [X] using that?”  
They’ll know what to do; the repo is already set up for it.

---

**Summary**

- **Just demo it:** Run `npm run dev`, share your screen.  
- **Send a link once (laptop must stay on):** Run `npm run dev` + `npm run share` or ngrok; send the tunnel or network URL.  
- **Link that works without your laptop:** Deploy to Vercel (or Netlify / GitHub Pages); see **DEPLOY.md** or section 4 above.
- **Host it internally:** Ask your team; point them at this repo and **DEPLOY_INTERNAL.md**.
