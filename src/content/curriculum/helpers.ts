import type { StandardId } from "../standards";
import type { BlockInput, CriticalTopic } from "./schema";

/**
 * Authors a multiple-choice question. The correct option is written first for
 * readability; the lesson player shuffles options with a seed per question, so
 * the right answer never sits in a predictable spot.
 */
export function ask(
  prompt: string,
  correct: string,
  wrong: readonly string[],
  explanation: string,
): BlockInput {
  return {
    kind: "question",
    question: { prompt, options: [correct, ...wrong], answer: 0, explanation },
  };
}

/**
 * Authors a diagnose-and-fix or "what do you do?" question: something in front
 * of the bartender right now. Same shape as ask().
 */
export function situation(
  prompt: string,
  correct: string,
  wrong: readonly string[],
  explanation: string,
): BlockInput {
  return {
    kind: "question",
    question: {
      prompt,
      options: [correct, ...wrong],
      answer: 0,
      explanation,
      format: "situation",
    },
  };
}

export function text(...paragraphs: string[]): BlockInput {
  return { kind: "text", paragraphs };
}

export function points(items: string[], title = "Remember"): BlockInput {
  return { kind: "key-points", title, items };
}

export function tip(title: string, body: string): BlockInput {
  return { kind: "callout", tone: "tip", title, text: body };
}

export function warning(title: string, body: string): BlockInput {
  return { kind: "callout", tone: "warning", title, text: body };
}

export function steps(title: string, items: string[]): BlockInput {
  return { kind: "steps", title, items };
}

/** The academy's standard for a technique, worded once in src/content/standards.ts. */
export function standard(id: StandardId): BlockInput {
  return { kind: "standard", standard: id };
}

/** Marks a question as one every exam for its course must be able to ask. */
export function critical(topic: CriticalTopic, block: BlockInput): BlockInput {
  if (block.kind !== "question") throw new Error("Only a question can be critical");
  return { ...block, question: { ...block.question, critical: topic } };
}
