import Link from "next/link";
import dynamic from "next/dynamic";
import { MotionDiv } from "@/components/motion";

const VaultCanvas = dynamic(() => import("@/components/VaultCanvas"), { ssr: false });

export default function HomePage() {
  return (
    <main className="relative min-h-dvh">
      <section className="relative mx-auto max-w-6xl px-6 pt-20 pb-10 md:pt-28">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <MotionDiv initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-sm tracking-widest text-white/50 mb-4">AccrueFlow? v2.0</p>
              <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
                The Timeless Intelligence Platform
              </h1>
              <p className="mt-5 text-white/70 text-base md:text-lg max-w-prose">
                A digital private bank for design and engineering leadership. Frictionless, unbiased, and secure. Our platform delivers $15k dossiers?no calls, no meetings, no bias.
              </p>
              <div className="mt-8 flex gap-4">
                <Link href="/intake" className="btn-primary">Begin Secure Intake</Link>
                <a href="#trust" className="inline-flex items-center px-5 py-3 rounded-lg border border-white/15 hover:border-white/30 transition">Why Trust AccrueFlow</a>
              </div>
            </MotionDiv>
          </div>
          <MotionDiv initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-b from-[#d7c061]/10 to-transparent blur-2xl" />
              <VaultCanvas />
            </div>
          </MotionDiv>
        </div>
      </section>

      <section id="trust" className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Unbiased Intelligence", desc: "No meetings. No narrative. Signals, not stories." },
            { title: "Bank-Grade Security", desc: "CSP, HSTS, and hardened intake. Built for private capital." },
            { title: "Frictionless Execution", desc: "Purchase, configure, and receive?without human contact." },
          ].map((f) => (
            <div key={f.title} className="card p-6">
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="card p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Ready for the Gold-Standard Intake?</h2>
            <p className="text-white/70 mt-2">It should feel like a vault, not a webform.</p>
          </div>
          <Link href="/intake" className="btn-primary">Open the Vault</Link>
        </div>
      </section>
    </main>
  );
}
