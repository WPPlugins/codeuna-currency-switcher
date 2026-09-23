document.addEventListener('change',e=>{if(e.target.matches('.dcs-select')&&e.target.value)location.href=e.target.value;});
document.addEventListener('click',e=>{
  if(e.target.matches('[data-dcs-notice] button')){e.target.closest('[data-dcs-notice]').remove();return;}
  // Toggle dropdown open/closed
  var btn=e.target.closest('.dcs-dropdown-current');
  if(btn){
    var dd=btn.closest('.dcs-dropdown'),isOpen=dd.classList.contains('is-open');
    document.querySelectorAll('.dcs-dropdown.is-open').forEach(function(d){d.classList.remove('is-open');var b=d.querySelector('.dcs-dropdown-current');if(b)b.setAttribute('aria-expanded','false');});
    if(!isOpen){dd.classList.add('is-open');btn.setAttribute('aria-expanded','true');}
    return;
  }
  // Close dropdown when a currency option is clicked
  if(e.target.closest('.dcs-option')){
    document.querySelectorAll('.dcs-dropdown.is-open').forEach(function(d){d.classList.remove('is-open');var b=d.querySelector('.dcs-dropdown-current');if(b)b.setAttribute('aria-expanded','false');});
    return;
  }
  // Close on outside click
  if(!e.target.closest('.dcs-dropdown')){
    document.querySelectorAll('.dcs-dropdown.is-open').forEach(function(d){d.classList.remove('is-open');var b=d.querySelector('.dcs-dropdown-current');if(b)b.setAttribute('aria-expanded','false');});
  }
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){document.querySelectorAll('.dcs-dropdown.is-open').forEach(function(d){d.classList.remove('is-open');var b=d.querySelector('.dcs-dropdown-current');if(b){b.setAttribute('aria-expanded','false');b.focus();}});}
});
// Swap broken CDN flag image for the Unicode emoji stored in data-fb
document.addEventListener('error',function(e){if(!e.target.classList||!e.target.classList.contains('dcs-flag'))return;var s=document.createElement('span');s.className='dcs-flag dcs-flag-fb';s.textContent=e.target.dataset.fb||e.target.alt;e.target.parentNode&&e.target.parentNode.replaceChild(s,e.target);},true);
function dcsConvert(form){const a=parseFloat(form.querySelector('.dcs-converter-amount').value||0),f=form.querySelector('.dcs-converter-from').value,t=form.querySelector('.dcs-converter-to').value,r=JSON.parse(form.querySelector('.dcs-rates-json').textContent||'{}');form.querySelector('.dcs-converter-output').textContent=(a/(parseFloat(r[f])||1)*(parseFloat(r[t])||1)).toFixed(2)+' '+t;}
document.addEventListener('input',e=>{const f=e.target.closest('.dcs-converter');if(f)dcsConvert(f);});document.addEventListener('change',e=>{const f=e.target.closest('.dcs-converter');if(f)dcsConvert(f);});
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('.dcs-converter').forEach(dcsConvert);
  // Move sidebar to <body> — bypasses CSS transform ancestor that breaks position:fixed
  var sb=document.querySelector('.dcs-sidebar');
  if(sb&&sb.parentNode!==document.body)document.body.appendChild(sb);
  // Sidebar tab click: open/close for touch + pointer devices
  if(sb){
    var tab=sb.querySelector('.dcs-sb-tab');
    if(tab)tab.addEventListener('click',function(e){e.stopPropagation();sb.classList.toggle('is-open');});
    // Close sidebar on outside tap/click
    document.addEventListener('click',function(e){if(!sb.contains(e.target))sb.classList.remove('is-open');});
  }
});
