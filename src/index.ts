import { Mastra } from "@mastra/core";
import { conferenceworkflow, evaluationLoop } from "./workflows/conference.js";

export const mastra = new Mastra({
  workflows: {
    "conference-scientifique": conferenceworkflow,
    "evaluation-loop": evaluationLoop,
  },
});

export { conferenceworkflow, evaluationLoop };
