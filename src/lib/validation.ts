import { z } from "zod";

export const intakeSchema = z.object({
  fullName: z.string().min(2).max(80),
  workEmail: z.string().email().max(120),
  company: z.string().min(2).max(120),
  domain: z.string().url().or(z.string().min(3)),
  useCase: z.string().min(10).max(1200),
  budgetTier: z.enum(["15k", "30k", "50k+"]),
  urgency: z.enum(["standard", "expedited"]),
  agreement: z.literal(true, { errorMap: () => ({ message: "Agreement required" }) }),
  // honeypot
  companyFax: z.string().max(0).optional().default(""),
});

export type IntakePayload = z.infer<typeof intakeSchema>;
