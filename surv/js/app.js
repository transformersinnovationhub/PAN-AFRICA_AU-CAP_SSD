import { SurveyState } from "./survey.state.js";
import { setRole } from "./auth.role.js";
import { renderAdminUI } from "./admin.ui.js";
import { buildReview } from "./review.dashboard.js";

document.addEventListener("roleChanged", () => {
  document.querySelectorAll("[data-view]").forEach(v => {
    v.style.display =
      v.dataset.view === SurveyState.role ? "block" : "none";
  });
});

window.switchRole = role => {
  SurveyState.role = role;
  setRole(role);
};

window.submitSurvey = snapshot => {
  SurveyState.submitted = true;
  SurveyState.submissionSnapshot = snapshot;
};
