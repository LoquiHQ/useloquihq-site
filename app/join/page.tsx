import type { Metadata } from "next";
import Link from "next/link";
import WaitlistForm from "../WaitlistForm";

export const metadata: Metadata = {
  title: "Join the LoquiHQ founding beta",
  description:
    "Join the LoquiHQ founding beta list. Founding shows are invited in cohorts of 20 to 30, in the order people join, with 90 days of Pro free when a spot opens.",
};

export default function Join() {
  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <Link className="logo" href="/" aria-label="LoquiHQ home">
            Loqui<span>HQ</span>
          </Link>
          <span className="dymo dymo--pink">Founding beta</span>
        </div>
      </header>

      <main>
        <section className="join" id="join" aria-labelledby="join-title" style={{ scrollMarginTop: 8 }}>
          <div className="wrap join-grid">
            <div>
              <p className="kicker" style={{ color: "var(--pink)" }}>
                Founding beta list
              </p>
              <h2 className="h2" id="join-title">
                Get your show <span className="hl">on the wall.</span>
              </h2>
              <p className="join-intro">
                We&rsquo;re opening LoquiHQ to founding shows in cohorts of 20 to 30. Every show is reviewed by hand, in the order people join, so the list moves at the speed of a real review. When your spot opens, you get 90 days of Pro free. Tell us about your podcast and we&rsquo;ll email you when it&rsquo;s your turn.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>
    </>
  );
}
