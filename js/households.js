
const rows = AppState.households.map(h=>`
<tr>
<td><a href="household.html?id=${h.id}">${h.id}</a></td>
<td>${h.lga}</td>
<td><span class="badge ${h.priority}">${h.priority}</span></td>
<td>${h.status}</td>
</tr>`).join('');
document.querySelector('.content').innerHTML = `
<table class="table">
<tr><th>ID</th><th>LGA</th><th>Priority</th><th>Status</th></tr>
${rows}
</table>`;
