/** One piece of advice the check can give. */
export type YourTurnOutcome = {
  id: string;
  title: string;
  body: string;
  pattern: { slug: string; name: string };
};

/** The "Your turn" check for one lesson: a prompt line, a few yes/no questions, and advice. */
export type YourTurnData = {
  /** `<course>/<lesson>` */
  id: string;
  /** One line asking the reader to think of a real case, e.g. "Think of one chat in your product." */
  prompt: string;
  /** 2 to 4 yes/no questions from the lesson's main rule. */
  questions: string[];
  outcomes: YourTurnOutcome[];
  /** Answers in question order (true = yes) → an outcome id. Must cover every combination. */
  decide: (answers: boolean[]) => string;
};
