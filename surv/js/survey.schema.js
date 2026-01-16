export const SurveySchema = {

  meta: {
    project: "AU-CAP",
    instrument: "Needs Assessment & Baseline",
    version: "1.0"
  },

  sections: [

    /* ============================
       ENUMERATION METADATA
    ============================ */
    {
      id: "meta",
      title: "Enumeration Information",
      roleVisibility: ["enumerator", "supervisor"],
      questions: [
        { id: "enumerator_id", type: "text", required: true },
        { id: "survey_type", type: "select", options: ["Baseline", "Endline", "Monitoring"] },
        { id: "lga", type: "select", options: ["Central","North","South","East","West"] },
        { id: "community", type: "text" },
        { id: "date", type: "auto_date" }
      ]
    },

    /* ============================
       HOUSEHOLD IDENTIFICATION
    ============================ */
    {
      id: "household",
      title: "Household Identification",
      questions: [
        { id: "household_id", type: "text", required: true },
        { id: "household_size", type: "number", required: true },
        { id: "hh_head_sex", type: "select", options: ["Male","Female"] },
        { id: "hh_head_age", type: "number" }
      ],
      derived: [
        {
          id: "female_headed",
          logic: "hh_head_sex === 'Female'"
        }
      ]
    },

    /* ============================
       HOUSING & BASIC SERVICES
    ============================ */
    {
      id: "housing",
      title: "Housing & Basic Services",
      indicators: ["WATER_ACCESS","SANITATION","ELECTRICITY"],
      questions: [
        {
          id: "water_source",
          type: "select",
          options: ["Piped","Borehole","Well","Surface"],
          scoreMap: { Piped:0, Borehole:0, Well:10, Surface:25 }
        },
        {
          id: "sanitation",
          type: "select",
          options: ["Improved","Shared","None"],
          scoreMap: { Improved:0, Shared:10, None:25 }
        },
        {
          id: "electricity",
          type: "select",
          options: ["Grid","Solar","Generator","None"],
          scoreMap: { Grid:0, Solar:0, Generator:5, None:15 }
        }
      ]
    },

    /* ============================
       LIVELIHOOD & INCOME
    ============================ */
    {
      id: "livelihood",
      title: "Livelihood & Economic Security",
      indicators: ["LIVELIHOOD_SECURITY"],
      questions: [
        {
          id: "primary_livelihood",
          type: "select",
          options: ["Salary","Trade","Agriculture","Labour","None"],
          scoreMap: {
            Salary:0, Trade:0, Agriculture:10, Labour:20, None:30
          }
        },
        {
          id: "income_stability",
          type: "select",
          options: ["Stable","Seasonal","None"],
          scoreMap: { Stable:0, Seasonal:15, None:30 }
        }
      ]
    },

    /* ============================
       SHOCKS & COPING
    ============================ */
    {
      id: "shocks",
      title: "Shocks & Coping Strategies",
      indicators: ["NEGATIVE_COPING"],
      questions: [
        {
          id: "experienced_shock",
          type: "boolean",
          scoreMap: { true:20, false:0 }
        },
        {
          id: "coping_strategy",
          type: "select",
          options: ["Savings","Borrowed","Reduced Meals","Sold Assets"],
          scoreMap: {
            Savings:5,
            Borrowed:10,
            "Reduced Meals":20,
            "Sold Assets":30
          },
          condition: "experienced_shock === true"
        }
      ]
    },

    /* ============================
       ACCESS TO SERVICES
    ============================ */
    {
      id: "services",
      title: "Access to Services",
      indicators: ["SERVICE_GAPS"],
      questions: [
        {
          id: "health_distance",
          type: "select",
          options: ["<5km",">5km"],
          scoreMap: { "<5km":0, ">5km":10 }
        },
        {
          id: "school_distance",
          type: "select",
          options: ["<5km",">5km"],
          scoreMap: { "<5km":0, ">5km":10 }
        },
        {
          id: "social_protection",
          type: "boolean",
          scoreMap: { true:0, false:10 }
        }
      ]
    }

  ]
};
