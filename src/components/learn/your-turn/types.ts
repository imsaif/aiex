/** One piece of advice the check can give. `title` gets the reader's moment ('' when blank). */
export type YourTurnOutcome = {
  id: string;
  title: (moment: string) => string;
  body: string;
  pattern: { slug: string; name: string };
};

/** The "Your turn" check for one lesson: a moment, a few yes/no questions, and advice. */
export type YourTurnData = {
  /** `<course>/<lesson>` */
  id: string;
  /** Label of the free-text field, e.g. "What's the moment?" */
  prompt: string;
  placeholder: string;
  /** 2 to 4 yes/no questions from the lesson's main rule. */
  questions: string[];
  outcomes: YourTurnOutcome[];
  /** Answers in question order (true = yes) → an outcome id. Must cover every combination. */
  decide: (answers: boolean[]) => string;
};
