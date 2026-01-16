import { loadWeightProfiles } from "./admin.weights.store.js";

function getActiveProfile() {
  const data = loadWeightProfiles();
  return data.profiles.find(p => p.active === true);
}

export function calculateVulnerability(answers) {

  const profile = getActiveProfile();
  const weights = profile.weights;

  let scores = {
    housing: 0,
    livelihood: 0,
    shocks: 0,
    demographics: 0,
    services: 0
  };

  // Housing
  scores.housing =
    answers.water_source_score +
    answers.sanitation_score +
    answers.electricity_score;

  // Livelihood
  scores.livelihood =
    answers.primary_livelihood_score +
    answers.income_stability_score;

  // Shocks
  scores.shocks =
    answers.experienced_shock_score +
    (answers.coping_strategy_score || 0);

  // Demographics
  if (answers.female_headed) scores.demographics += 10;
  if (answers.dependency_ratio > 0.8) scores.demographics += 20;
  else if (answers.dependency_ratio >= 0.5) scores.demographics += 10;

  // Services
  scores.services =
    answers.health_distance_score +
    answers.school_distance_score +
    answers.social_protection_score;

  Object.keys(scores).forEach(k => scores[k] = Math.min(scores[k], 100));

  const finalScore =
    scores.housing * weights.housing +
    scores.livelihood * weights.livelihood +
    scores.shocks * weights.shocks +
    scores.demographics * weights.demographics +
    scores.services * weights.services;

  return {
    profile_id: profile.id,
    profile_name: profile.name,
    weights_used: weights,
    domainScores: scores,
    finalScore: Math.round(finalScore),
    category:
      finalScore >= 70 ? "High" :
      finalScore >= 40 ? "Medium" : "Low"
  };
}
