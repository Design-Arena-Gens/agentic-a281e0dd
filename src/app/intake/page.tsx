import SecureForm from "@/components/SecureForm";
import { MotionDiv } from "@/components/motion";

export const metadata = {
  title: "Secure Intake ? AccrueFlow",
};

export default function IntakePage() {
  return (
    <main className="relative min-h-dvh">
      <section className="relative mx-auto max-w-3xl px-6 pt-16 pb-20">
        <MotionDiv initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-6">
            <p className="text-sm tracking-widest text-white/50">Bank-Grade Intake</p>
            <h1 className="text-3xl md:text-4xl font-semibold mt-2">Open the Vault</h1>
            <p className="text-white/70 mt-2">No demos. No calls. Provide context. We deliver a dossier?frictionless and secure.</p>
          </div>
          <SecureForm />
        </MotionDiv>
      </section>
    </main>
  );
}
