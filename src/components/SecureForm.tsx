"use client";

import { useMemo, useState } from "react";
import { z } from "zod";
import { intakeSchema, type IntakePayload } from "@/lib/validation";
import { MotionDiv, MotionButton } from "@/components/motion";

const steps = ["Identity", "Context", "Confirmation"] as const;

export default function SecureForm() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [okId, setOkId] = useState<string | null>(null);

  const [form, setForm] = useState<IntakePayload>({
    fullName: "",
    workEmail: "",
    company: "",
    domain: "",
    useCase: "",
    budgetTier: "15k",
    urgency: "standard",
    agreement: false,
    companyFax: "", // honeypot
  });

  const stepValid = useMemo(() => {
    try {
      if (step === 0) {
        z.object({ fullName: intakeSchema.shape.fullName, workEmail: intakeSchema.shape.workEmail, company: intakeSchema.shape.company, domain: intakeSchema.shape.domain }).parse(form);
      } else if (step === 1) {
        z.object({ useCase: intakeSchema.shape.useCase, budgetTier: intakeSchema.shape.budgetTier, urgency: intakeSchema.shape.urgency }).parse(form);
      } else {
        z.object({ agreement: intakeSchema.shape.agreement }).parse(form);
      }
      return true;
    } catch {
      return false;
    }
  }, [form, step]);

  const update = (k: keyof IntakePayload, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const t = await res.text();
        throw new Error(t || `Submission failed (${res.status})`);
      }
      const data = await res.json();
      setOkId(data.id || "ok");
    } catch (e: any) {
      setError(e.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (okId) {
    return (
      <div className="card p-8 text-center space-y-3">
        <h2 className="text-2xl font-semibold">Vault Access Initiated</h2>
        <p className="text-white/70">Reference ID: <span className="text-gold">{okId}</span></p>
        <p className="text-white/60 text-sm">You will receive your dossier with next steps via your work email once the request clears automated checks.</p>
      </div>
    );
  }

  return (
    <div className="card p-6 md:p-8">
      <div className="flex items-center gap-2 text-xs tracking-widest text-white/50">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`h-6 w-6 rounded-full grid place-items-center border ${i <= step ? 'border-gold text-black bg-gold' : 'border-white/20 text-white/60'}`}>{i+1}</div>
            <span className={i === step ? "text-gold" : ""}>{s}</span>
            {i < steps.length - 1 && <span className="mx-2 h-px w-8 bg-white/15" />}
          </div>
        ))}
      </div>

      <hr className="divider my-6" />

      {step === 0 && (
        <MotionDiv initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Full name</label>
            <input className="input" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Jane Doe" />
          </div>
          <div>
            <label className="label">Work email</label>
            <input className="input" value={form.workEmail} onChange={(e) => update("workEmail", e.target.value)} placeholder="jane@company.com" />
          </div>
          <div>
            <label className="label">Company</label>
            <input className="input" value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="Acme Corp" />
          </div>
          <div>
            <label className="label">Primary domain</label>
            <input className="input" value={form.domain} onChange={(e) => update("domain", e.target.value)} placeholder="https://acme.com" />
          </div>
          {/* Honeypot */}
          <input className="hidden" tabIndex={-1} autoComplete="off" value={form.companyFax} onChange={(e) => update("companyFax", e.target.value)} name="companyFax" />
        </MotionDiv>
      )}

      {step === 1 && (
        <MotionDiv initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4">
          <div>
            <label className="label">What outcome are you buying?</label>
            <textarea className="input min-h-[140px]" value={form.useCase} onChange={(e) => update("useCase", e.target.value)} placeholder="Describe the signals you need, target stakeholders, deadlines, and constraints." />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Budget tier</label>
              <div className="grid grid-cols-3 gap-2">
                {["15k","30k","50k+"].map((b) => (
                  <button key={b} type="button" onClick={() => update("budgetTier", b as any)} className={`rounded-lg px-3 py-2 border ${form.budgetTier===b? 'border-gold text-gold' : 'border-white/15 text-white/70 hover:border-white/30'}`}>{b}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Urgency</label>
              <div className="flex gap-2">
                {[{k:"standard", label:"Standard"}, {k:"expedited", label:"Expedited"}].map((u) => (
                  <button key={u.k} type="button" onClick={() => update("urgency", u.k as any)} className={`rounded-lg px-3 py-2 border ${form.urgency===u.k? 'border-gold text-gold' : 'border-white/15 text-white/70 hover:border-white/30'}`}>{u.label}</button>
                ))}
              </div>
            </div>
          </div>
        </MotionDiv>
      )}

      {step === 2 && (
        <MotionDiv initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="p-4 rounded-lg border border-white/10 bg-white/5 text-sm text-white/70">
            Submissions are screened via automated checks. We do not accept consumer data, PII targeting, or illegal content. Your payment link and dossier ETA will be issued upon acceptance.
          </div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1" checked={form.agreement} onChange={(e) => update("agreement", e.target.checked)} />
            <span>I agree to the Acceptable Use and attest authority to request this intelligence.</span>
          </label>
        </MotionDiv>
      )}

      {error && <p className="mt-4 text-sm text-red-300">{error}</p>}

      <div className="mt-6 flex justify-between">
        <MotionButton whileTap={{ scale: 0.98 }} disabled={step===0} onClick={() => setStep((s)=>Math.max(0,s-1))} className="px-4 py-2 rounded-lg border border-white/15 text-sm disabled:opacity-40">Back</MotionButton>
        {step < steps.length - 1 ? (
          <MotionButton whileTap={{ scale: 0.98 }} disabled={!stepValid} onClick={() => setStep((s)=>Math.min(steps.length-1,s+1))} className="btn-primary disabled:opacity-40">Continue</MotionButton>
        ) : (
          <MotionButton whileTap={{ scale: 0.98 }} disabled={!stepValid || submitting} onClick={onSubmit} className="btn-primary disabled:opacity-40">{submitting? 'Submitting?' : 'Submit Secure Request'}</MotionButton>
        )}
      </div>
    </div>
  );
}
