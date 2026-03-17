# User Story → Four Widgets Map

**Source:** User Story for OpenAI Onsite (3).md  
**Persona:** Hazel (Striver) — gig work, saving for Spain/France trip + home down payment.

---

## Widget order (as in user story)

| # | User story widget | Our component | When it appears |
|---|-------------------|---------------|------------------|
| 1 | **\<Credit Health widget\>** | `CreditHealthWidget` | After Hazel taps notification / “learn more”. CK shows loading → widget with real data highlighting increase in CCU. |
| 2 | **\<Money Management experience\>** | `CashFlowWidget` | After Hazel’s reply about gig work. “CK returns the Money Management experience showing week on week spending vs cash flow.” ChatGPT then asks how many hours she worked (Jan 12, Jan 26, Feb 9). |
| 3 | **\<We show Hazel her historical spending patterns\>** | `TopSpendingCategoriesWidget` | After Hazel gives trip ($2,500) and down payment ($75k) targets. CK shows historical spending patterns, shares thinking with ChatGPT, suggests two savings envelopes. |
| 4 | **\<show a savings envelope widget\>** | `SavingsEnvelope` (View B) | After Hazel says “Yes absolutely!” — envelope for down payment funded with $27k. |

---

## Narrative alignment

- **Step 1 (Credit Health):** ChatGPT’s message should mirror the story: note from **Credit Karma**, **Chase Freedom Unlimited** ~35% utilization, **$750** balance rolled over, categories **restaurants, gas, shopping** (each up ~$250), **Spain/France trip** — offer to dig in and pick quick adjustments.
- **Step 2 (Cash flow):** Story has ChatGPT explain “weeks where you earn more on DoorDash but spending climbs faster,” sweet spot weeks Jan 12, Jan 26, Feb 9, then ask “about how many hours did you work” those weeks. Our copy should reflect that.
- **Step 3 (Historical spending):** Story has CK “show Hazel her historical spending patterns” and suggest two envelopes. Our Top spending categories widget is the right artifact; ChatGPT then delivers the full plan (pay $750, Trip $2,500, Home $75k, $1,200/mo, alert).
- **Step 4 (Plan + Envelope A):** Full plan in ChatGPT message + Savings Envelope with “Execute Plan.”
- **Step 5 (Envelope B):** User “Yes absolutely!” → show savings envelope widget funded with $27k. ChatGPT: “All set — envelopes are created and the alert is on.”

---

## Summary

The prototype uses the **four widgets in the correct order**. The main gap is **copy**: ChatGPT lines should be tightened to the user story (Chase Freedom Unlimited, 35% utilization, $750, restaurants/gas/shopping, trip + down payment, hours worked, sweet spot, then plan and envelope).
