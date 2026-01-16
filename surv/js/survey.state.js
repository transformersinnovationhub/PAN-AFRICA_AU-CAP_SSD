export const SurveyState = {
  role: "enumerator",
  answers: {},
  members: [],
  submitted: false,
  submissionSnapshot: null
};

export function setAnswer(id, value) {
  SurveyState.answers[id] = value;
}

export function addMember(member) {
  SurveyState.members.push(member);
}

export function lockSubmission(snapshot) {
  SurveyState.submitted = true;
  SurveyState.submissionSnapshot = snapshot;
  localStorage.setItem("AU_CAP_SUBMISSION", JSON.stringify(snapshot));
}
