const STORAGE_KEY = "AU_CAP_WEIGHT_PROFILES";

export function loadWeightProfiles() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);

  // Default seed (first run)
  const defaults = {
    profiles: [
      {
        id: "BASELINE_STANDARD",
        name: "Standard AU-CAP Baseline",
        active: true,
        created_at: new Date().toISOString(),
        weights: {
          housing: 0.25,
          livelihood: 0.25,
          shocks: 0.20,
          demographics: 0.15,
          services: 0.15
        }
      }
    ]
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
  return defaults;
}

export function saveWeightProfiles(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
