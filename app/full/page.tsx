"use client";

import React from "react";
import { ChatLayout } from "@/components/ChatLayout";
import { NotificationPills } from "@/components/NotificationPills";
import { A2AProgressStepper } from "@/components/A2AProgressStepper";
import { ToolCallHeader } from "@/components/ToolCallHeader";
import { CreditCardUsageWidget } from "@/components/CreditCardUsageWidget";
import { CashFlowSummaryWidget } from "@/components/CashFlowSummaryWidget";
import { SavingsEnvelope } from "@/components/SavingsEnvelope";
import { Image, FileText, BarChart3, Code } from "lucide-react";

const STEP_1_STEPPER_STEPS = [
  { label: "Credit Karma is looking at recent changes in her credit..." },
  { label: "Utilization spiked recently..." },
  { label: "Analyzing spending..." },
  { label: "Seeing week on week cash flow fluctuations..." },
  { label: "Synthesizing results…" },
];

const STEP_2_STEPPER_STEPS = [
  { label: "...Letting CK know about your savings goals" },
  { label: "...Letting CK know about your DoorDash work" },
  { label: "CK is looking at income from DoorDash each week..." },
  { label: "Looking for trends in income vs spending..." },
  { label: "Synthesizing results..." },
];

const STEP_5_STEPPER_STEPS = [
  { label: "...Letting CK know your savings goals" },
  { label: "CK analyzing your current savings..." },
  { label: "CK looking at cash flows..." },
  { label: "CK suggests a plan..." },
];

const SAVINGS_PLAN_ITEMS = [
  { label: "Pay off $750 balance to stop interest", amount: "$750" },
  { label: "Create Trip envelope", amount: "$2,500" },
  { label: "Create Home envelope", amount: "$26,750" },
];

const HOMEPAGE_ACTIONS = [
  { label: "Create image", icon: Image, color: "text-[#008600]" },
  { label: "Summarize text", icon: FileText, color: "text-orange-500" },
  { label: "Analyze data", icon: BarChart3, color: "text-blue-600" },
  { label: "Code", icon: Code, color: "text-purple-500" },
] as const;

/**
 * Full-length V2 prototype: one scrollable screen, entire flow (homepage → envelope done).
 * Served at /full — no nested routes. For Figma capture or review.
 */
export default function FullPage() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#1c1c1e] py-4">
      <ChatLayout
        isActiveChat={true}
        onQuickActionClick={() => {}}
        onInputClick={() => {}}
        fullHeightCapture={true}
      >
        <div
          id="full-flow-frame"
          className="relative mx-auto flex w-full max-w-[390px] flex-col gap-8 pb-40"
          style={{ minHeight: "fit-content" }}
        >
          {/* Step 0: Homepage */}
          <section className="flex flex-col gap-6">
            <h1 className="pt-4 font-sans text-2xl font-bold text-[#111827]">
              What can I help with?
            </h1>
            <div className="grid grid-cols-2 gap-3">
              {HOMEPAGE_ACTIONS.map(({ label, icon: Icon, color }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm"
                >
                  <Icon className={`h-5 w-5 flex-shrink-0 ${color}`} strokeWidth={2} />
                  <span className="font-sans text-sm font-medium text-[#111827]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <NotificationPills onCreditKarmaClick={() => {}} />
          </section>

          {/* Step 1 — Loading: Credit Karma thinking */}
          <section className="flex flex-col gap-4">
            <A2AProgressStepper
              steps={STEP_1_STEPPER_STEPS}
              headerLabel="Credit Karma is looking at recent changes in her credit..."
              stepDurationMs={1200}
              initialCompleteCount={STEP_1_STEPPER_STEPS.length}
              initialExpanded={true}
            />
          </section>

          {/* Step 1: CCU widget + ChatGPT */}
          <section className="flex flex-col gap-4">
            <div className="min-w-0">
              <ToolCallHeader />
              <CreditCardUsageWidget />
            </div>
            <div className="pr-2 space-y-3">
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                I'm seeing a note from <strong>Credit Karma</strong> about a recent change: your <strong>Chase Freedom Unlimited</strong> is up to about <strong>35% utilization</strong>, and it looks like <strong>a balance of $750 rolled over</strong> from last month.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                When I look at the categories Credit Karma flagged, the biggest jumps are <strong>restaurants, gas, and shopping</strong> — they're each up by about $250 so this doesn't look like one huge purchase, it looks like a bunch of smaller "life stuff" adding up.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                We've been talking a lot about saving money recently, I know you have a <strong>trip to France</strong> coming up and are <strong>thinking about saving for a house</strong>, do you want to dig into what changed and see if we can get you back on track?
              </p>
            </div>
          </section>

          {/* Step 2: User bubble + Loading + Cash flow widget + ChatGPT */}
          <section className="flex flex-col gap-4">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                Ugh I know! I started delivering food after work the last couple months to try to make extra income. But driving around, smelling all that food, and now I have no free time, spending is getting away from me a bit!
              </div>
            </div>
            <A2AProgressStepper
              steps={STEP_2_STEPPER_STEPS}
              headerLabel="Sharing your response with Credit Karma..."
              stepDurationMs={1200}
              initialCompleteCount={STEP_2_STEPPER_STEPS.length}
              initialExpanded={true}
            />
            <div className="min-w-0">
              <ToolCallHeader />
              <CashFlowSummaryWidget />
            </div>
            <div className="pr-2 space-y-3">
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                That honestly makes a lot of sense. Gig work is supposed to help… but it can accidentally become a "spend more to cope" trap: more driving, more snacks/meals out, more "I deserve this," and less time to plan ahead.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                Credit Karma's view of your cash flow is also showing something counterintuitive: there are weeks where you <strong>earn more on DoorDash</strong>, but your <strong>spending climbs even faster</strong>, so your net progress is actually worse. And when a balance carries, you're getting hit twice — <strong>interest costs</strong> and <strong>higher utilization</strong>, which can matter if you're thinking about a mortgage in the next couple years.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                Quick question so we can line this up correctly: about how many hours did you work the weeks of <strong>Jan 12</strong>, <strong>Jan 26</strong>, and <strong>Feb 9</strong>? Those weeks look like your "sweet spot" weeks.
              </p>
            </div>
          </section>

          {/* Step 3: User bubble + ChatGPT */}
          <section className="flex flex-col gap-4">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                I ended up only doing about 5 hours each of those weeks. I thought I was doing really well by pushing to over ten hours the last couple weeks but I think the stress was getting to me.
              </div>
            </div>
            <div className="pr-2 space-y-3">
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                That's really helpful — and it tracks with what I'm seeing. When you were around <strong>~5 hours</strong>, you had enough extra income to help, but not so much stress/time-pressure that spending drifted upward. When you pushed past <strong>10 hours</strong>, it looks like the wheels started to come off a bit — which is super common.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                So rather than "work harder," the play here is: <strong>work the amount that actually nets you savings</strong>, then set up guardrails so the plan holds even on tired weeks.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                Before I suggest exact envelope amounts and alerts: can you tell me your targets for both goals — <strong>how much you want for the Spain/France trip</strong> and <strong>how much you want saved for the down payment</strong> (and rough timing for each)?
              </p>
            </div>
          </section>

          {/* Step 4: User bubble */}
          <section>
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                That sounds great, I want to manage my savings better but it's just so stressful and who has the time? We're going to stay in hostels and keep our costs on the lower end but splash out a bit so I'm looking to save $2500 for my trip this fall and I've seen a few apartments right around $375k so i'm targeting $75k saved.
              </div>
            </div>
          </section>

          {/* Step 5 — Loading: CK analyzing savings + plan */}
          <section className="flex flex-col gap-4">
            <A2AProgressStepper
              steps={STEP_5_STEPPER_STEPS}
              headerLabel="Letting CK know your savings goals..."
              stepDurationMs={1200}
              initialCompleteCount={STEP_5_STEPPER_STEPS.length}
              initialExpanded={true}
            />
          </section>

          {/* Step 5: Savings envelope View A + ChatGPT */}
          <section className="flex flex-col gap-4">
            <div className="min-w-0">
              <ToolCallHeader />
              <SavingsEnvelope
                goalAmount={75000}
                fundedAmount={27000}
                planItems={SAVINGS_PLAN_ITEMS}
                automationLabel="Transfer $1,200/month to Home envelope"
                onExecutePlan={() => {}}
                executed={false}
              />
            </div>
            <div className="pr-2 space-y-3">
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                Perfect — thank you. Here's what I'd do based on the full picture Credit Karma is sharing:
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                <strong>1. Stop the credit card from snowballing.</strong><br />
                You've got a small carried balance (<strong>~$750</strong>). The simplest, cleanest move is to <strong>pay that off from savings</strong> now so you're not paying interest and your utilization can come back down. That helps both cash flow <em>and</em> your future home plan.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                <strong>2. Create two "out of sight, out of mind" envelopes.</strong><br />
                <strong>Trip envelope:</strong> funded to <strong>$2,500</strong><br />
                <strong>Home envelope:</strong> your long-term goal (<strong>$75k</strong>)<br />
                Given you already have a solid cushion, we can fund the trip envelope now, then push everything else toward the home envelope.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                <strong>3. Automate the monthly move + add an early-warning alert.</strong><br />
                Credit Karma's trend suggests you can safely target around <strong>$1,200/month</strong> toward your home goal if you keep gig work around that <strong>5-hour sweet spot</strong>. And I'd add a monthly alert that triggers if spending starts trending over plan — not to shame you, just to catch it early and adjust before it turns into a carried balance again.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                If you want, I can have <strong>Credit Karma</strong> set up the two envelopes, move the $750 payoff, and turn on the alert (and optionally route part of your paycheck automatically). Want me to tell Credit Karma to go ahead?
              </p>
            </div>
          </section>

          {/* Step 6: User bubble + Envelope View B + ChatGPT */}
          <section className="flex flex-col gap-4">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                Yes absolutely! That sounds amazing!
              </div>
            </div>
            <div className="min-w-0">
              <ToolCallHeader />
              <SavingsEnvelope
                goalAmount={75000}
                fundedAmount={27000}
                planItems={SAVINGS_PLAN_ITEMS}
                automationLabel="Transfer $1,200/month to Home envelope"
                executed={true}
              />
            </div>
            <div className="pr-2 space-y-3">
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                All set — envelopes are created and the alert is on.
              </p>
              <p className="font-body text-[16px] leading-relaxed text-[#111827]">
                <strong>Do you want to take the next step on (a) tightening the top 2–3 spending categories, (b) building a realistic trip budget, or (c) figuring how to shorten the home timeline without burning you out?</strong>
              </p>
            </div>
          </section>
        </div>
      </ChatLayout>
    </div>
  );
}
