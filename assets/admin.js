'use strict';
document.addEventListener('DOMContentLoaded', () => {

  /* ── Fade-out & remove row ── */
  const bindRemove = root =>
    root.querySelectorAll('.dcs-remove').forEach(btn => {
      btn.onclick = () => {
        const tr = btn.closest('tr');
        tr.style.transition = 'opacity .18s, transform .18s';
        tr.style.opacity    = '0';
        tr.style.transform  = 'translateX(8px)';
        setTimeout(() => tr.remove(), 200);
      };
    });
  bindRemove(document);

  /* ── Disabled-row visual based on checkbox state ── */
  const updateRowState = row => {
    const cb = row.querySelector('input[type="checkbox"]');
    if (cb) row.classList.toggle('dcs-row-disabled', !cb.checked);
  };
  document.querySelectorAll('#dcs-currency-table tbody tr').forEach(updateRowState);
  document.addEventListener('change', e => {
    if (e.target.type === 'checkbox' && e.target.closest('#dcs-currency-table'))
      updateRowState(e.target.closest('tr'));
  });

  /* ── Add currency row with fade-in ── */
  const table = document.querySelector('#dcs-currency-table tbody');
  const add   = document.querySelector('#dcs-add-currency');
  const tpl   = document.querySelector('#dcs-row-template');

  if (add && table && tpl) {
    add.addEventListener('click', () => {
      // Use a small counter safe for 32-bit PHP int (Date.now() overflows on 32-bit servers)
      const i    = Math.floor(Math.random() * 2000000) + 10000;
      const html = tpl.innerHTML.replaceAll('__i__', i);
      const box  = document.createElement('tbody');
      box.innerHTML = html.trim();
      const row = box.firstElementChild;
      row.style.opacity   = '0';
      row.style.transform = 'translateY(-4px)';
      table.appendChild(row);
      bindRemove(row);
      updateRowState(row);
      requestAnimationFrame(() => {
        row.style.transition = 'opacity .22s, transform .22s';
        row.style.opacity    = '1';
        row.style.transform  = 'translateY(0)';
      });
      row.querySelector('.dcs-code')?.focus();
    });
  }

});
