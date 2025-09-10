function toggleMenu(){const m=document.querySelector('.menu');m.style.display=m.style.display==='flex'?'none':'flex';}
function hasAllIDs(keys, fields){return keys.every(k => typeof fields[k] === 'string' && fields[k].startsWith('entry.'));}
function showNative(formId, iframeWrapId){const f=document.getElementById(formId),w=document.getElementById(iframeWrapId);if(f)f.classList.remove('hidden');if(w)w.style.display='none';}
function showIframe(frameId, src){const f=document.getElementById(frameId);if(f&&src)f.src=src;}
async function post(url, fd){await fetch(url, { method:'POST', mode:'no-cors', body:fd });}
function buildFD(form, fields){const fd=new FormData();form.querySelectorAll('[data-field]').forEach(el=>{const key=el.getAttribute('data-field');const entry=fields[key];if(entry)fd.append(entry, el.value);});return fd;}
document.addEventListener('DOMContentLoaded', ()=>{
  const cfg = window.SBH_CONFIG || {}; const fields = cfg.FIELDS || {};

  // Stripe buttons (placeholders until you paste links in config.js)
  document.querySelectorAll('.plan-btn').forEach(btn=>{
    const plan = btn.getAttribute('data-plan'); const link = (cfg.STRIPE||{})[plan];
    if(link && !String(link).startsWith('PASTE_')){ btn.href = link; }
    else { btn.addEventListener('click', (e)=>{ e.preventDefault(); alert('Add your Stripe Payment Link for ' + plan + ' in config.js'); }); }
  });

  // Iframe on by default (wired to your Google Form)
  showIframe('subFrame', (cfg.EMBEDS||{}).SUB_EMBED_SRC);

  // If you later fill entry.xxxxx IDs, this will auto-switch to native submit
  const subKeys = ['SUB_COMPANY','SUB_TRADE','SUB_ZIPS','SUB_CREW','SUB_DOCS','SUB_EMAIL'];
  if(hasAllIDs(subKeys, fields)){
    showNative('subForm','subIframeWrap');
    const form = document.getElementById('subForm');
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const fd = buildFD(form, fields);
      await post((cfg.FORMS||{}).SUB_FORM_URL, fd);
      alert('Thanks! Your free trial request has been received.');
      form.reset();
    });
  }
});