
const state = window.AppState;
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const hh = state.households.find(h => h.id === id);

// if (!hh) location.href = 'households.html';



// INIT META
document.getElementById('hhId').textContent = hh.id;
document.getElementById('hhLga').textContent = hh.lga;
document.getElementById('hhPriority').textContent = hh.priority;
document.getElementById('caseStatus').textContent = 'Active';

// MOCK BASELINE
const baseline = { well: 42, res: 38, ag: 45 };
const followup = { well: baseline.well + hh.delta, res: baseline.res + hh.delta, ag: baseline.ag - hh.delta };

baseWell.textContent = baseline.well;
baseRes.textContent = baseline.res;
baseAg.textContent = baseline.ag;

fWell.value = followup.well;
fRes.value = followup.res;
fAg.value = followup.ag;

function calcDelta() {
  const dw = fWell.value - baseline.well;
  const dr = fRes.value - baseline.res;
  const da = fAg.value - baseline.ag;

  setDelta(dWell, dw);
  setDelta(dRes, dr);
  setDelta(dAg, da);
}

function setDelta(el, val) {
  el.textContent = (val > 0 ? '+' : '') + val;
  el.className = 'delta ' + (val >= 0 ? 'up' : 'down');
} {
  dWell.textContent = fWell.value - baseline.well;
  dRes.textContent = fRes.value - baseline.res;
  dAg.textContent = fAg.value - baseline.ag;
}

[fWell, fRes, fAg].forEach(i => i.addEventListener('input', calcDelta));
calcDelta();

// TIMELINE
const timeline = [
  'Assessment submitted',
  'Assessment validated',
  'Follow-up in progress'
];
const tl = document.getElementById('timelineList');
timeline.forEach(t => {
  const li = document.createElement('li');
  li.textContent = t;
  tl.appendChild(li);
});

// ACTIONS
document.getElementById('saveFollowup').onclick = () => {
  const a = document.getElementById('autosave');
  a.classList.remove('hidden');
  setTimeout(() => {
    a.classList.add('hidden');
    toast('Follow-up saved');
  }, 1200);
};
document.getElementById('validateBtn').onclick = () => toast('Case validated');
document.getElementById('approveBtn').onclick = () => toast('Case approved');

// TABS
document.querySelectorAll('.tab').forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll('.tab, .tab-panel').forEach(el => el.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  };
});

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 2500);
}