export function shouldShow(question, answers) {
  if (!question.condition) return true;
  try {
    return Function("answers", `return ${question.condition}`)(answers);
  } catch {
    return false;
  }
}

export function computeDerived(answers) {
  const derived = {};

  // Dependency ratio
  const dependents = (answers.children_under_15 || 0) + (answers.elderly_over_65 || 0);
  derived.dependency_ratio =
    answers.household_size > 0
      ? dependents / answers.household_size
      : 0;

  derived.female_headed = answers.hh_head_sex === "Female";

  return derived;
}
