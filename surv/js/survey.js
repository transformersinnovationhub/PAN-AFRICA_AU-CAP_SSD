let step = 0;
const screens = document.querySelectorAll('.screen');
const steps = document.querySelectorAll('.step');

const survey = {
  household:{},
  members:[]
};

function show(i){
  screens.forEach((s,idx)=>s.classList.toggle('active',idx===i));
  steps.forEach((s,idx)=>s.classList.toggle('active',idx===i));
}

function next(){ if(step < screens.length-1) show(++step) }
function prev(){ if(step > 0) show(--step) }

function addMember(){
  if(!m_name.value || !m_age.value) return;

  survey.members.push({
    name:m_name.value,
    age:m_age.value,
    sex:m_sex.value,
    education:m_edu.value,
    employment:m_emp.value
  });

  renderMembers();
  m_name.value = m_age.value = '';
}

function renderMembers(){
  members.innerHTML = '';
  survey.members.forEach(m=>{
    members.innerHTML += `
      <div class="member">
        <b>${m.name}</b> (${m.sex}, ${m.age})<br>
        ${m.education} | ${m.employment}
      </div>`;
  });
}

function submitSurvey(){
  survey.household = {
    id:hh_id.value,
    lga:lga.value,
    size:hh_size.value,
    female_head:female_head.checked,
    water:water.value,
    sanitation:sanitation.value,
    power:power.value,
    livelihood:livelihood.value,
    income:income.value
  };

  localStorage.setItem('AU_CAP_SURVEY',JSON.stringify(survey));
  alert('Survey submitted successfully');
  location.reload();
}

show(0);
