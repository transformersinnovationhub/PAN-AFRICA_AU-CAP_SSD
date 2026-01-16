
const id = new URLSearchParams(location.search).get('id');
const h = AppState.households.find(x=>x.id===id);
document.querySelector('.content').innerHTML = h ? `
<h2>${h.id}</h2>
<p>LGA: ${h.lga}</p>
<p>Status: ${h.status}</p>
<div class="cards">
 <div class="card">Baseline<br>${JSON.stringify(h.baseline)}</div>
 <div class="card">Follow-up<br>${JSON.stringify(h.followup)}</div>
</div>` : 'Case not found';
