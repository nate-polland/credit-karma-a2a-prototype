# Credit Karma × ChatGPT A2A Prototype

High-fidelity React prototype for the Agent-to-Agent integration: mobile chat view with sequential elements per `.cursor/rules/credit-karma-prototype.mdc`.

## Quick start

From this folder (`prototype/`):

```bash
npm install   # first time only
npm run dev
```

Then open the URL shown in the terminal (e.g. **http://localhost:3000**; if that port is in use, Next.js will use 3001, 3002, etc.). Use a narrow viewport (~390px) or DevTools device mode for mobile fidelity.

- **/** — Hazel user story (Credit Score → Cash Flow → Top Spending → Savings Envelope).
- **/v2** — V2 narrative: exact copy from `v2/User_Narrative.md`, CCU widget (Step 1), Cash flow summary widget (Step 2), same shell and design language.
- **/new** — New prototype (minimal flow; add your own steps and widgets).

## Sharing privately (password protection)

**Full walkthrough:** See **[DEPLOY.md](./DEPLOY.md)** for step-by-step: GitHub → Vercel → password → share.

Short version:

1. **Set a password** (only when deploying):
   - Copy `.env.example` to `.env.local` in this folder.
   - Set `NEXT_PUBLIC_PROTOTYPE_PASSWORD` to a password you’ll share (e.g. `ck-demo-2025`).
   - For **local dev**, leave it unset and the app loads with no gate.

2. **Deploy** to Vercel (or Netlify):
   - Push your repo and import the project in [Vercel](https://vercel.com).
   - In the project **Settings → Environment Variables**, add:
     - Name: `NEXT_PUBLIC_PROTOTYPE_PASSWORD`
     - Value: (the password you chose)
   - Redeploy so the variable is applied.

3. **Share** the deployment URL and the password with your coworker. They enter it once; a cookie keeps them in for 7 days.

**Note:** The password is checked in the browser (so it appears in the client bundle). Use a simple shared secret, not a password you use elsewhere.

## Sequential layout

1. **AI chat bubble** — Credit utilization 12%, score 662; suggests pulling up recent spending.
2. **User chat bubble** — "Yes please do" (right-aligned, light gray).
3. **Loading state** — "Pulling in your Credit Karma transactions" (light gray text, no bubble).
4. **Credit Karma widget** — White card with ck + "Credit Karma"; "Your DoorDash spending" + $1,080; trend "$956 from last month" (alert-red); 6-month bar chart (Recharts, no grid); transaction list (Jan 2026, Dec 2025).
5. **Follow-up AI bubble** — "In particular, it looked like you went from..."

## Design tokens

- **primary-green:** #008600 (bars, ck logo)
- **alert-red:** #FF818C (trend indicator)
- **text-primary:** #111827
- **text-secondary:** #6B7280
- Widget: white surface, rounded-2xl, subtle border and shadow.

## Running inside Credit Karma

**Not sure how to deploy?** Start with **[HOW_TO_SHARE.md](./HOW_TO_SHARE.md)** — screen share, temporary link (tunnel), or ask your team.

**Already have a platform?** See [DEPLOY_INTERNAL.md](./DEPLOY_INTERNAL.md) for Docker, Node, and static-export.

## GitHub Pages (shareable link)

The repo root includes a workflow that builds this prototype and deploys it to **GitHub Pages** on every push to `main`. See **[GITHUB_PAGES_SETUP.md](../../../../GITHUB_PAGES_SETUP.md)** at the repo root for: add GitHub remote, push, enable Pages in Settings, and get a link like `https://YOUR_ORG.github.io/YOUR_REPO/` to share with your org.

## References

- Blueprint: `.cursor/rules/credit-karma-prototype.mdc`
- Visual refs: `../references/*.png`
