const DOMAIN_WEIGHTS = {
  household: 0.20,
  services: 0.30,
  livelihoods: 0.25,
  shocks: 0.25
};



let currentStep = 1;
const totalSteps = 4;
// SUBMIT
document.getElementById("surveyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let score = 0;

  // Household
  if (Number(household_size.value) >= 6) score += 10;
  if (hh_sex.value === "female") score += 5;

  // Services
  if (water_source.value === "unsafe") score += 15;
  if (toilet.value !== "improved") score += 10;
  if (electricity.value === "no") score += 10;
  if (dwelling.value === "temporary") score += 10;

  // Livelihoods
  if (income_source.value === "none") score += 15;
  if (employment_stability.value !== "stable") score += 10;

  // Shocks
  if (shock.value === "yes") score += 15;
  if (coping.value === "reduced_food" || coping.value === "sold_assets") {
    score += 15;
  }

  const classification =
    score >= 70 ? "High" :
    score >= 40 ? "Medium" : "Low";

  const results = document.getElementById("results");
  results.style.display = "block";
  results.innerHTML = `
    <h3>Household Vulnerability Result</h3>
    <p><strong>Score:</strong> ${score}</p>
    <p><strong>Classification:</strong> ${classification}</p>
  `;
});


function updateUI() {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.querySelector(`.section[data-step="${currentStep}"]`)
    .classList.add("active");

  document.querySelectorAll(".sidebar li").forEach((li, i) => {
    li.classList.toggle("active", i + 1 === currentStep);
  });

  document.getElementById("progress").style.width =
    `${(currentStep / totalSteps) * 100}%`;
}

function nextStep() {
  if (currentStep < totalSteps) {
    currentStep++;
    updateUI();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    updateUI();
  }
}

updateUI();


function scoreHousehold(householdSize, hhSex) {
  let s = 0;
  if (householdSize >= 6) s += 50;
  if (hhSex === "female") s += 50;
  return s;
}

function scoreServices(water, toilet, electricity, dwelling) {
  let s = 0;
  if (water === "unsafe") s += 30;
  if (toilet !== "improved") s += 30;
  if (electricity === "no") s += 20;
  if (dwelling === "temporary") s += 20;
  return Math.min(s, 100);
}

function scoreLivelihoods(income, stability) {
  let s = 0;
  if (income === "none") s += 50;
  if (stability !== "stable") s += 50;
  return s;
}

function scoreShocks(shock, coping) {
  let s = 0;
  if (shock === "yes") s += 50;
  if (coping === "reduced_food" || coping === "sold_assets") s += 50;
  return s;
}



function drawChart(data) {
  const canvas = document.getElementById("domainChart");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const labels = Object.keys(data);
  const values = Object.values(data);

  const max = Math.max(...values);
  const barWidth = 60;
  const gap = 30;
  const startX = 40;
  const baseY = 180;

  values.forEach((val, i) => {
    const height = (val / max) * 140;
    const x = startX + i * (barWidth + gap);
    const y = baseY - height;

    // Bar
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(x, y, barWidth, height);

    // Value
    ctx.fillStyle = "#e5e7eb";
    ctx.fillText(val.toFixed(1), x + 15, y - 5);

    // Label
    ctx.fillText(labels[i], x + 5, baseY + 15);
  });
}


const householdSize = document.getElementById("household_size").value;
const hhSex = document.getElementById("hh_sex").value;
const waterSource = document.getElementById("water_source").value;
const toiletType = document.getElementById("toilet").value;
const electricityAccess = document.getElementById("electricity").value;
const dwellingType = document.getElementById("dwelling").value;
const incomeSource = document.getElementById("income_source").value;
const employmentStability = document.getElementById("employment_stability").value;
const shockVal = document.getElementById("shock").value;
const copingVal = document.getElementById("coping").value;

// SUBMIT
document.getElementById("surveyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const householdScore = scoreHousehold(householdSize, hhSex);
  const servicesScore = scoreServices(
    waterSource,
    toiletType,
    electricityAccess,
    dwellingType
  );
  const livelihoodsScore = scoreLivelihoods(
    incomeSource,
    employmentStability
  );
  const shocksScore = scoreShocks(shockVal, copingVal);

  const finalScore =
    householdScore * DOMAIN_WEIGHTS.household +
    servicesScore * DOMAIN_WEIGHTS.services +
    livelihoodsScore * DOMAIN_WEIGHTS.livelihoods +
    shocksScore * DOMAIN_WEIGHTS.shocks;

  const classification =
    finalScore >= 70 ? "High" :
    finalScore >= 40 ? "Medium" : "Low";

  const results = document.getElementById("results");
  results.style.display = "block";
  results.innerHTML = `
    <h3>Household Vulnerability Result</h3>
    <p><strong>Final Score:</strong> ${finalScore.toFixed(1)}</p>
    <p><strong>Classification:</strong> ${classification}</p>

    <h4>Domain Breakdown</h4>
    <ul>
      <li>Household: ${householdScore}</li>
      <li>Services: ${servicesScore}</li>
      <li>Livelihoods: ${livelihoodsScore}</li>
      <li>Shocks: ${shocksScore}</li>
    </ul>

    <canvas id="domainChart" width="400" height="220"></canvas>
  `;

  drawChart({
    Household: householdScore * DOMAIN_WEIGHTS.household,
    Services: servicesScore * DOMAIN_WEIGHTS.services,
    Livelihoods: livelihoodsScore * DOMAIN_WEIGHTS.livelihoods,
    Shocks: shocksScore * DOMAIN_WEIGHTS.shocks
  });

  console.log({
  householdSize,
  hhSex,
  waterSource,
  toiletType,
  electricityAccess,
  dwellingType,
  incomeSource,
  employmentStability,
  shockVal,
  copingVal
});

});
