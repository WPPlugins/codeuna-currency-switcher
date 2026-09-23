(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var row = document.querySelector('#the-list tr[data-slug="codeuna-currency-switcher"]');
    if (!row) return;

    /* Stamp cells — border-collapse tables ignore bg/shadow on <tr> */
    row.querySelectorAll('td, th').forEach(function (c) { c.classList.add('dcs-pl-cell'); });
    var first = row.querySelector('th.check-column, td.check-column');
    if (first) first.classList.add('dcs-pl-first');

    /* Force normal weight on every row-action element via inline style
       (highest possible specificity — overrides any CSS including WP core) */
    row.querySelectorAll('.row-actions, .row-actions *').forEach(function (el) {
      el.style.setProperty('font-weight', 'normal', 'important');
    });
  });
})();
