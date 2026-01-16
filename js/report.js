const households = window.store.households;


function initReports() {
const total = households.length;
document.getElementById('totalHH').textContent = total;


const high = households.filter(h => h.priority === 'High').length;
document.getElementById('highPct').textContent = Math.round((high / total) * 100) + '%';


const avg = households.reduce((a, h) => a + h.delta, 0) / total;
document.getElementById('avgDelta').textContent = avg.toFixed(1);


const lgaGroups = {};
households.forEach(h => {
lgaGroups[h.lga] = lgaGroups[h.lga] || [];
lgaGroups[h.lga].push(h);
});


const tbody = document.getElementById('lgaTable');
let riskCount = 0;


Object.keys(lgaGroups).forEach(lga => {
const list = lgaGroups[lga];
const improved = list.filter(h => h.delta > 0).length;
const bad = list.filter(h => h.delta < 0).length;
const dominant = list.filter(h => h.priority === 'High').length > list.length / 2 ? 'High' : 'Mixed';


if (dominant === 'High') riskCount++;


const tr = document.createElement('tr');
tr.innerHTML = `
<td>${lga}</td>
<td>${list.length}</td>
<td>${Math.round((improved / list.length) * 100)}%</td>
<td>${Math.round((bad / list.length) * 100)}%</td>
<td>${dominant}</td>
<td><a href="households.html?lga=${lga}">View</a></td>`;
tbody.appendChild(tr);
});


document.getElementById('riskLga').textContent = riskCount;
}


initReports();