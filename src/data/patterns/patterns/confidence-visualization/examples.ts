import { Example } from '../../../../types';

export const examples: Example[] = [
  {
    title: "GPTZero - Highly Confident",
    description: "GPTZero puts its confidence into words before the numbers. Here it is highly confident the text was AI generated, and the gauge and the breakdown agree: 100% AI. A clear result gets a clear statement.",
    image: "/images/examples/gptzero-high-confidence.png",
    altText: "GPTZero result reading \"We are highly confident this text was AI generated\", with a full gauge and a breakdown of 0% human, 0% mixed, 100% AI"
  },
  {
    title: "GPTZero - Moderately Confident",
    description: "One step down, the wording softens to moderately confident and the message adds \"Proceed with caution.\" The breakdown shows 86% human and 14% AI, so readers can see how much doubt is left.",
    image: "/images/examples/gptzero-moderate-confidence.png",
    altText: "GPTZero result reading \"We are moderately confident this text is entirely human\", with a breakdown of 86% human, 0% mixed, 14% AI"
  },
  {
    title: "GPTZero - Uncertain",
    description: "When the signals are split, GPTZero says it is uncertain and offers \"human\" only as its best guess. The 58% human, 2% mixed, 40% AI breakdown shows why the result should not settle anything alone.",
    image: "/images/examples/gptzero-uncertain-confidence.png",
    altText: "GPTZero result reading \"We are uncertain about this document\", likely human, with a breakdown of 58% human, 2% mixed, 40% AI"
  },
  {
    title: "AlphaFold - Confidence Bands on a Protein",
    description: "AlphaFold scores each part of a predicted protein (pLDDT) and colors it by band: dark blue above 90, light blue 70 to 90, yellow 50 to 70, orange below 50. Four bands on the structure show which regions to trust, without a precise number on every part.",
    image: "/images/examples/confidence-visualization/alphafold-plddt.gif",
    altText: "AlphaFold model of the protein Ephrin-B2 colored by confidence, beside a key with four bands from very high (dark blue) to very low (orange)",
    imageCredit: "EMBL-EBI Training, CC BY 4.0, cropped",
    url: "https://www.ebi.ac.uk/training/online/courses/alphafold/inputs-and-outputs/evaluating-alphafolds-predicted-structures-using-confidence-scores/plddt-understanding-local-confidence/"
  }
];
