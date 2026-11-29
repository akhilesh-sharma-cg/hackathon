// SmartGrain AI demo interactions. Data is stored in this browser only.
(function () {
  const read = (key) => { try { return JSON.parse(localStorage.getItem('sg_' + key) || '[]') } catch { return [] } };
  document.querySelectorAll('form[data-save]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries()); data.createdAt = new Date().toISOString();
    const key = form.dataset.save; const records = read(key); records.push(data); localStorage.setItem('sg_' + key, JSON.stringify(records));
    const note = form.querySelector('.form-note'); if (note) note.textContent = 'Thank you! Your information has been saved in this browser demo.';
    form.reset();
  }));
  const search = document.getElementById('foodSearch'), filter = document.getElementById('foodFilter'), grid = document.getElementById('foodGrid');
  function filterFood() { if (!grid) return; const q = (search?.value || '').toLowerCase(); const cat = filter?.value || 'all'; let shown = 0; grid.querySelectorAll('.food-card').forEach(card => { const ok = (cat === 'all' || card.dataset.category === cat) && (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(q); card.hidden = !ok; if (ok) shown++; }); let empty = grid.querySelector('.empty-state'); if (!shown && !empty) { empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = 'No matching food listings. Try another search.'; grid.appendChild(empty) } else if (empty) { empty.hidden = shown > 0 } }
  search?.addEventListener('input', filterFood); filter?.addEventListener('change', filterFood);
  document.querySelectorAll('.accept-btn').forEach(btn => btn.addEventListener('click', () => { const requests = read('foodRequests'); requests.push({ item: btn.dataset.item, createdAt: new Date().toISOString() }); localStorage.setItem('sg_foodRequests', JSON.stringify(requests)); const msg = document.getElementById('foodMessage'); if (msg) msg.textContent = 'Request saved for ' + btn.dataset.item + '. This demo does not notify a donor.'; }));
})();
