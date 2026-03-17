"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChatLayout } from "@/components/ChatLayout";
import { NotificationPills } from "@/components/NotificationPills";
import { A2AProgressStepper } from "@/components/A2AProgressStepper";
import { ToolCallHeader } from "@/components/ToolCallHeader";
import { CreditCardUsageWidget } from "@/components/CreditCardUsageWidget";
import { Image, FileText, BarChart3, Code } from "lucide-react";

type Step = 0 | 1 | 2 | 3 | 4 | 5;

const STEP_1_STEPPER_STEPS = [
  { label: "Credit Karma is looking at recent changes in her credit..." },
  { label: "Utilization spiked recently..." },
  { label: "Analyzing spending..." },
  { label: "Seeing week on week cash flow fluctuations..." },
  { label: "Synthesizing results…" },
];

const STEP_2_STEPPER_STEPS = [
  { label: "...Letting CK know about your savings goals" },
  { label: "...Letting CK now about your DoorDash work" },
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

const HOMEPAGE_ACTIONS = [
  { label: "Create image", icon: Image, color: "text-[#008600]" },
  { label: "Summarize text", icon: FileText, color: "text-orange-500" },
  { label: "Analyze data", icon: BarChart3, color: "text-blue-600" },
  { label: "Code", icon: Code, color: "text-purple-500" },
] as const;

/** Each line in the loading stepper stays visible for this long (ms) before the next appears */
const STEPPER_DURATION_MS = 1200;

function parseStepFromUrl(s: string | null): Step {
  if (s == null) return 0;
  const n = parseInt(s, 10);
  if (Number.isNaN(n) || n < 0 || n > 5) return 0;
  return n as Step;
}

export default function V2Page() {
  const searchParams = useSearchParams();
  const urlStep = parseStepFromUrl(searchParams?.get("step") ?? null);

  const [step, setStepState] = useState<Step>(urlStep);
  const [step1Resolved, setStep1Resolved] = useState(urlStep >= 1);
  const [step2Resolved, setStep2Resolved] = useState(urlStep >= 2);
  const [step4Resolved, setStep4Resolved] = useState(urlStep >= 4);
  const [step1ActiveIndex, setStep1ActiveIndex] = useState(urlStep >= 1 ? STEP_1_STEPPER_STEPS.length : 0);
  const [step2ActiveIndex, setStep2ActiveIndex] = useState(urlStep >= 2 ? STEP_2_STEPPER_STEPS.length : 0);
  const [step4ActiveIndex, setStep4ActiveIndex] = useState(urlStep >= 4 ? STEP_5_STEPPER_STEPS.length : 0);

  const isActiveChat = step >= 1;
  const step1ContentRef = useRef<HTMLDivElement>(null);
  const step2ContentRef = useRef<HTMLDivElement>(null);
  const step4ContentRef = useRef<HTMLDivElement>(null);
  const step1StepperRef = useRef<HTMLDivElement>(null);
  const step2StepperRef = useRef<HTMLDivElement>(null);
  const step4StepperRef = useRef<HTMLDivElement>(null);

  // Refs for interval ids so we can clear from inside the tick and in cleanup. Effect must NOT depend on activeIndex or every tick would re-run and clear the timer.
  const step1IntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const step2IntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const step4IntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sync step number from URL when URL changes (e.g. direct link, back/forward).
  // Do NOT sync resolved flags or active indices here: after in-app navigation we
  // call replaceState(?step=1), which can make urlStep update and re-run this effect;
  // if we set step1Resolved(true) here the stepper timer would never start.
  // Resolved flags come from initial state (for ?step=2 loads) and from setStep / timer.
  useEffect(() => {
    setStepState(urlStep);
  }, [urlStep]);

  // Stepper timers (from-scratch): one setInterval per step when we're on that step and not resolved.
  // Deps are only [step, stepNResolved] so advancing activeIndex does NOT re-run the effect and clear the timer.
  // Clear interval inside the tick when we reach the end, and in cleanup when leaving step or resolved.
  useEffect(() => {
    if (step !== 1 || step1Resolved) {
      if (step1IntervalRef.current) {
        clearInterval(step1IntervalRef.current);
        step1IntervalRef.current = null;
      }
      return;
    }
    const length = STEP_1_STEPPER_STEPS.length;
    step1IntervalRef.current = setInterval(() => {
      setStep1ActiveIndex((prev) => {
        const next = prev + 1;
        if (next >= length) {
          setStep1Resolved(true);
          if (step1IntervalRef.current) {
            clearInterval(step1IntervalRef.current);
            step1IntervalRef.current = null;
          }
          return next;
        }
        return next;
      });
    }, STEPPER_DURATION_MS);
    return () => {
      if (step1IntervalRef.current) {
        clearInterval(step1IntervalRef.current);
        step1IntervalRef.current = null;
      }
    };
  }, [step, step1Resolved]);

  useEffect(() => {
    if (step !== 2 || step2Resolved) {
      if (step2IntervalRef.current) {
        clearInterval(step2IntervalRef.current);
        step2IntervalRef.current = null;
      }
      return;
    }
    const length = STEP_2_STEPPER_STEPS.length;
    step2IntervalRef.current = setInterval(() => {
      setStep2ActiveIndex((prev) => {
        const next = prev + 1;
        if (next >= length) {
          setStep2Resolved(true);
          if (step2IntervalRef.current) {
            clearInterval(step2IntervalRef.current);
            step2IntervalRef.current = null;
          }
          return next;
        }
        return next;
      });
    }, STEPPER_DURATION_MS);
    return () => {
      if (step2IntervalRef.current) {
        clearInterval(step2IntervalRef.current);
        step2IntervalRef.current = null;
      }
    };
  }, [step, step2Resolved]);

  useEffect(() => {
    if (step !== 4 || step4Resolved) {
      if (step4IntervalRef.current) {
        clearInterval(step4IntervalRef.current);
        step4IntervalRef.current = null;
      }
      return;
    }
    const length = STEP_5_STEPPER_STEPS.length;
    step4IntervalRef.current = setInterval(() => {
      setStep4ActiveIndex((prev) => {
        const next = prev + 1;
        if (next >= length) {
          setStep4Resolved(true);
          if (step4IntervalRef.current) {
            clearInterval(step4IntervalRef.current);
            step4IntervalRef.current = null;
          }
          return next;
        }
        return next;
      });
    }, STEPPER_DURATION_MS);
    return () => {
      if (step4IntervalRef.current) {
        clearInterval(step4IntervalRef.current);
        step4IntervalRef.current = null;
      }
    };
  }, [step, step4Resolved]);

  // Keep URL in sync when step changes (for shareable links and Figma multi-frame capture)
  useEffect(() => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    if (step === 0) params.delete("step");
    else params.set("step", String(step));
    const qs = params.toString();
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [step, searchParams]);

  // Anchor on the loading screen (stepper), not the widget, so it doesn't get lost on click or when resolved
  useEffect(() => {
    if (step !== 1 && step !== 2 && step !== 4) return;
    const ref = step === 1 ? step1StepperRef : step === 2 ? step2StepperRef : step4StepperRef;
    const t = setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    return () => clearTimeout(t);
  }, [step]);

  const setStep = (next: Step) => {
    setStepState(next);
    // Only mark a step resolved when advancing past it (so stepper timers run when we land on 1, 2, or 4)
    if (next >= 2) setStep1Resolved(true);
    if (next >= 3) setStep2Resolved(true);
    if (next >= 5) setStep4Resolved(true);
  };

  const handleInputClick = () => {
    if (step === 1 && step1Resolved) setStep(2);
    else if (step === 2 && step2Resolved) setStep(3);
    else if (step === 3) setStep(4);
    else if (step === 4 && step4Resolved) setStep(5);
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#1c1c1e] py-4">
      <ChatLayout
        isActiveChat={isActiveChat}
        onQuickActionClick={() => {}}
        onInputClick={handleInputClick}
      >
        <div className="relative mx-auto flex w-full max-w-[390px] flex-col gap-8 pb-40 px-4">
          {/* Step 0: Homepage */}
          {step === 0 && (
            <>
              <h1 className="pt-4 font-sans text-2xl font-bold text-[#111827]">
                What can I help with?
              </h1>
              <div className="grid grid-cols-2 gap-3">
                {HOMEPAGE_ACTIONS.map(({ label, icon: Icon, color }) => (
                  <button
                    key={label}
                    type="button"
                    className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-left shadow-sm hover:bg-gray-50"
                    aria-label={label}
                  >
                    <Icon className={`h-5 w-5 flex-shrink-0 ${color}`} strokeWidth={2} />
                    <span className="font-sans text-sm font-medium text-[#111827]">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
              <NotificationPills onCreditKarmaClick={() => setStep(1)} />
            </>
          )}

          {/* Step 1: Stepper (persisted, collapsible) → CCU widget + ChatGPT */}
          {step >= 1 && (
            <>
              <div ref={step1StepperRef}>
                <A2AProgressStepper
                  key="stepper-1"
                  steps={STEP_1_STEPPER_STEPS}
                  headerLabel="Credit Karma is looking at recent changes in her credit..."
                  onComplete={() => setStep1Resolved(true)}
                  stepDurationMs={STEPPER_DURATION_MS}
                  initialExpanded={true}
                  initialCompleteCount={step > 1 || step1Resolved ? STEP_1_STEPPER_STEPS.length : 0}
                  expanded={step === 1 ? true : false}
                  activeIndex={step === 1 && !step1Resolved ? step1ActiveIndex : step > 1 || step1Resolved ? STEP_1_STEPPER_STEPS.length : undefined}
                />
              </div>
              {step >= 1 && step1Resolved && (
                <>
                  <div ref={step1ContentRef} className="min-w-0">
                    <ToolCallHeader />
                    <CreditCardUsageWidget />
                  </div>
                  <div className="pr-2 space-y-4">
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      I'm seeing a note from <strong>Credit Karma</strong> about a recent change: your <strong>Chase Freedom Unlimited</strong> is up to about <strong>35% utilization</strong>, and it looks like <strong>a balance of $750 rolled over</strong> from last month.
                    </p>
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      When I look at the categories Credit Karma flagged, the biggest jumps are <strong>restaurants, gas, and shopping</strong> — they're each up by about $250 so this doesn't look like one huge purchase, it looks like a bunch of smaller "life stuff" adding up.
                    </p>
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      We've been talking a lot about saving money recently, I know you have a <strong>trip to Europe</strong> coming up, do you want to dig into what changed and see if we can get you back on track?
                    </p>
                  </div>
                </>
              )}
            </>
          )}

          {/* Step 2: User bubble → Stepper → Cash flow widget + ChatGPT */}
          {step >= 2 && (
            <>
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                  Ugh I know! I started delivering food after work the last couple months to try to make extra income. But driving around, smelling all that food, and now I have no free time, spending is getting away from me a bit!
                </div>
              </div>
              <div ref={step2StepperRef}>
                <A2AProgressStepper
                  key="stepper-2"
                  steps={STEP_2_STEPPER_STEPS}
                  headerLabel="Sharing your response with Credit Karma..."
                  onComplete={() => setStep2Resolved(true)}
                  stepDurationMs={STEPPER_DURATION_MS}
                  initialExpanded={true}
                  initialCompleteCount={step > 2 || step2Resolved ? STEP_2_STEPPER_STEPS.length : 0}
                  expanded={step === 2 ? true : false}
                  activeIndex={step === 2 && !step2Resolved ? step2ActiveIndex : step > 2 || step2Resolved ? STEP_2_STEPPER_STEPS.length : undefined}
                />
              </div>
              {step >= 2 && step2Resolved && (
                <>
                  <div ref={step2ContentRef} className="min-w-0">
                    <ToolCallHeader />
                    <img
                      src="/v2-ref/spendingv2.png"
                      alt="Jan 4 - Mar 3 cash flow"
                      className="w-full rounded-2xl shadow-sm"
                    />
                  </div>
                  <div className="pr-2 space-y-4">
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      That honestly makes a lot of sense. Gig work is supposed to help… but it can accidentally become a "spend more to cope" trap: more driving, more snacks/meals out, more "I deserve this," and less time to plan ahead.
                    </p>
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      Credit Karma's view of your cash flow is also showing something counterintuitive: there are weeks where you <strong>earn more on DoorDash</strong>, but your <strong>spending climbs even faster</strong>, so your net progress is actually worse. And when a balance carries, you're getting hit twice — <strong>interest costs</strong> and <strong>higher utilization</strong>, which can matter if you're still thinking about a new car in the next couple years.
                    </p>
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      So rather than "work harder," the play here is: <strong>work the amount that actually nets you savings</strong>, then set up guardrails so the plan holds even on tired weeks.
                    </p>
                    <div className="space-y-3 font-body text-[16px] leading-[1.6] text-[#111827]">
                      <p><strong>What to do</strong></p>
                      <p>So we'd suggest two things:</p>
                      <p><strong>1.</strong> Figure out the right working balance to maximize extra income without sending spending higher. Looking at your spending, <strong>about how many hours did you work the weeks of Jan 12, Jan 26, and Feb 9?</strong> Those weeks look like your "sweet spot" weeks.</p>
                      <p><strong>2.</strong> Set up a savings plan for your <strong>Europe trip</strong>. On average for a 10 day trip to France and Spain costs about $2,000, would you like to start there?</p>
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {/* Step 3: User bubble only (ChatGPT forms a plan — narrative has no ChatGPT response here) */}
          {step >= 3 && (
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                I ended up only doing about 5 hours each of those weeks. I thought I was doing really well by pushing to over ten hours the last couple weeks but I think the stress was getting to me.
                We're going to stay in hostels and keep our costs on the lower end but splash out a bit so I'm looking to save $2,500 for my trip this fall.
              </div>
            </div>
          )}

          {/* Step 4: Stepper → Recommendation (exact narrative) + SavingsEnvelope View A */}
          {step >= 4 && (
            <>
              <div ref={step4StepperRef}>
                <A2AProgressStepper
                  key="stepper-4"
                  steps={STEP_5_STEPPER_STEPS}
                  headerLabel="Letting CK know your savings goals..."
                  onComplete={() => setStep4Resolved(true)}
                  stepDurationMs={STEPPER_DURATION_MS}
                  initialExpanded={true}
                  initialCompleteCount={step > 4 || step4Resolved ? STEP_5_STEPPER_STEPS.length : 0}
                  expanded={step === 4 ? true : false}
                  activeIndex={step === 4 && !step4Resolved ? step4ActiveIndex : step > 4 || step4Resolved ? STEP_5_STEPPER_STEPS.length : undefined}
                />
              </div>
              {step >= 4 && step4Resolved && (
                <>
                  <div ref={step4ContentRef} className="min-w-0">
                    <ToolCallHeader />
                    <img
                      src="/v2-ref/05-envelope-view-a.png"
                      alt="Recommended plan"
                      className="w-full rounded-2xl shadow-sm"
                    />
                  </div>
                  <div className="pr-2 space-y-4">
                    <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                      Perfect — thank you. Here's what I'd do based on the full picture Credit Karma is sharing:
                    </p>
                    <div className="space-y-4 font-body text-[16px] leading-[1.6] text-[#111827]">
                      <p><strong>1. Work no more than 5 hours per week</strong><br />This is your sweet spot, you're earning enough and not increasing spending to compensate for stress.</p>
                      <p><strong>2. Stop the credit card from snowballing.</strong><br />You've got a small carried balance (<strong>~$750</strong>). The simplest, cleanest move is to <strong>pay that off from savings</strong> now so you're not paying interest and your utilization can come back down. That helps both cash flow and your future home plan.</p>
                      <p><strong>3. Create an "out of sight, out of mind" savings envelope for your trip:</strong><br />We'll set a goal to save <strong>$2,500</strong>; we'll set aside money for your upcoming trip here so it's out of sight for now and worry-free spending when you go.</p>
                      <p><strong>4. Fund the envelope.</strong><br />Credit Karma suggests you keep about 6 months of spending readily available. Beyond that, you have $1,978 of additional savings. We also think you <strong>can save $220/month</strong> if you keep gig work up. After paying off your credit card, we can <strong>fund your trip envelope with $1,200</strong> and automatically move the extra $220 in each month. This will keep you on track to your savings goal without causing stress.</p>
                      <p><strong>5. Add early-warning alert.</strong><br />As bonus peace of mind we'll <strong>add an alert that triggers if spending starts trending over plan</strong> — not to shame you, just to catch it early and adjust before it turns into a carried balance again.</p>
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {/* Step 5: User bubble + Envelope View B + ChatGPT */}
          {step >= 5 && (
            <>
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#e5e5e5] px-4 py-3.5 font-sans text-[16px] leading-relaxed text-[#111827]">
                  Yes absolutely! That sounds amazing!
                </div>
              </div>
              <div className="min-w-0">
                <ToolCallHeader />
                <img
                  src="/v2-ref/06-envelope-view-b.png"
                  alt="Intuit Money Savings envelope"
                  className="w-full rounded-2xl shadow-sm"
                />
              </div>
              <div className="pr-2 space-y-4">
                <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                  All set — envelopes are created and the alert is on.
                </p>
                <p className="font-body text-[16px] leading-[1.6] text-[#111827]">
                  <strong>Do you want to take the next step on (a) tightening the top 2–3 spending categories or (b) building an itemized trip budget?</strong>
                </p>
              </div>
            </>
          )}
        </div>
      </ChatLayout>
    </div>
  );
}
