import { loadWeightProfiles, saveWeightProfiles } from "./admin.weights.store.js";

export function renderAdminUI(container) {
  const data = loadWeightProfiles();

  container.innerHTML = "";

  data.profiles.forEach(profile => {
    const row = document.createElement("div");
    row.className = "card";

    let inputs = Object.entries(profile.weights)
      .map(([k,v]) =>
        `<label>${k}
          <input type="number" step="0.01" value="${v}"
           data-profile="${profile.id}" data-key="${k}">
         </label>`
      ).join("");

    row.innerHTML = `
      <h4>${profile.name}</h4>
      <div class="grid">${inputs}</div>
      <button ${profile.active ? "disabled" : ""}>
        ${profile.active ? "Active" : "Activate"}
      </button>
    `;

    container.appendChild(row);
  });

  container.querySelectorAll("input").forEach(input => {
    input.onchange = e => {
      const p = data.profiles.find(x => x.id === e.target.dataset.profile);
      p.weights[e.target.dataset.key] = Number(e.target.value);
      saveWeightProfiles(data);
    };
  });
}
