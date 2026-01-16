import { calculateVulnerability } from "./survey.scoring.js";

export function buildReview(snapshot, role) {
  const result = calculateVulnerability(snapshot.answers);

  let flags = [];

  if (
    snapshot.answers.household_size !== snapshot.members.length
  ) {
    flags.push("Household size does not match members listed");
  }

  if (
    snapshot.answers.experienced_shock === false &&
    snapshot.answers.coping_strategy
  ) {
    flags.push("Coping strategy selected without shock");
  }

  return {
    result,
    flags,
    showWeights: role !== "enumerator"
  };
}
