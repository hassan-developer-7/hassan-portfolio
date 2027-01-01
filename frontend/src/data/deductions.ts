export const deductions = [
  ["untrusted AI tool call", "unsafe write mutation risk", "human-in-the-loop approval"],
  ["edited job description", "stale AI analysis risk", "revision check & lease lock"],
  ["concurrent checkout spike", "inventory race condition", "pessimistic row locking"],
  ["Arabic forms read out of order", "layout assumes left-to-right text", "reusable RTL components"],
  ["AI reviews are hard to verify", "claims lack source locations", "require exact file and line citations"],
] as const;
