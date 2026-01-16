export const WeightProfiles = {

  DEFAULT: {
    label: "Standard AU-CAP Baseline",
    active: true,
    last_updated: "2026-01-01",

    weights: {
      housing: 0.25,
      livelihood: 0.25,
      shocks: 0.20,
      demographics: 0.15,
      services: 0.15
    }
  },

  EMERGENCY_RESPONSE: {
    label: "Emergency / Shock Response",
    active: false,

    weights: {
      housing: 0.20,
      livelihood: 0.20,
      shocks: 0.35,
      demographics: 0.15,
      services: 0.10
    }
  },

  LIVELIHOOD_FOCUS: {
    label: "Livelihood Recovery Focus",
    active: false,

    weights: {
      housing: 0.20,
      livelihood: 0.40,
      shocks: 0.15,
      demographics: 0.10,
      services: 0.15
    }
  }
};
