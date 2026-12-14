// Keep the random submission key distinct even after GA4's phone-number redaction.
(() => {
 const form=document.querySelector('.m-rfq form');
 if(!form)return;
 function freshId(){
  const bytes=crypto.getRandomValues(new Uint8Array(12));
  const key=Array.from(bytes,n=>String.fromCharCode(65+(n>>4),65+(n&15))).join('');
  form.querySelector('[data-submission-id]').value='YC-'+document.documentElement.lang.toUpperCase()+'-'+key;
 }
 freshId();
 form.addEventListener('reset',()=>queueMicrotask(freshId));
 document.querySelectorAll('[data-primary-cta][href="#quoteForm"]').forEach(a=>{
  a.addEventListener('click',()=>{form.dataset.ctaLocation=a.dataset.ctaLocation;});
 });
})();

;(()=>{
 const f=document.querySelector('.m-rfq form');
 if(!f)return;
 const ok=f.querySelector('.form-success');
 let id;
 f.addEventListener('submit',()=>{ok.hidden=true;id=f.querySelector('[data-submission-id]').value},true);
 new MutationObserver(()=>{if(!ok.hidden&&id){
 document.dispatchEvent(new CustomEvent('yuchen:quote-submit-success',{detail:{submissionId:id,ctaLocation:f.dataset.ctaLocation||'quote_form'}}));id=null;
 }}).observe(ok,{attributes:true,attributeFilter:['hidden']});
})();
