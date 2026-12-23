import type { Metadata } from "next";

import { CollegePlanner } from "@/components/college-planner";

export const metadata: Metadata = {
  title: "For colleges",
  description: "Estimate a New Delhi immersion from ₹3,000 per student per day, pick simulations, or open an InteractUp chapter on your campus.",
};

export default function CollegesPage() {
  return (
    <>
      <section className="wrap pb-16 pt-12 md:pb-24 md:pt-20">
        <h1 className="loud max-w-[15ch] text-[clamp(2.8rem,8vw,7.4rem)]">Take the classroom to a Delhi market.</h1>
        <p className="mt-8 max-w-[40rem] text-xl leading-normal">
          Teams get a little seed money and have to grow it by selling, pricing and negotiating with real people. Around that sit simulations, workshops and city visits, planned with your department over two to seven days.
        </p>
      </section>
      <CollegePlanner />
    </>
  );
}
