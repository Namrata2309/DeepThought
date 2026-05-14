const { z } = require('zod');

// We define the exact shape the LLM must return.
// Zod's .default() automatically fills in missing keys!
const AnalysisSchema = z.object({
  score: z.object({
    value: z.number().min(1).max(10).catch(5), // If LLM returns "seven", catch it and default to 5
    label: z.string().default("Unknown"),
    band: z.string().default("Uncategorized"),
    justification: z.string().default("No justification provided."),
    confidence: z.string().default("low")
  }),
  evidence: z.array(z.object({
    quote: z.string(),
    signal: z.string().default("neutral"),
    dimension: z.string().default("general"),
    interpretation: z.string().default("Needs review.")
  })).default([]),
  kpiMapping: z.array(z.object({
    kpi: z.string(),
    evidence: z.string(),
    systemOrPersonal: z.string().default("personal")
  })).default([]),
  gaps: z.array(z.object({
    dimension: z.string(),
    detail: z.string()
  })).default([]),
  followUpQuestions: z.array(z.object({
    question: z.string(),
    // Here is the magic: if the LLM forgets these keys, Zod injects them instantly.
    targetGap: z.string().default("General"),
    lookingFor: z.string().default("More context needed from supervisor.")
  })).default([])
});

module.exports = { AnalysisSchema };