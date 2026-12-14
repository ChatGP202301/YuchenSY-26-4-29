(()=>{
 const [settings,notice,accept,reject,ok,fail,_,phone,privacy]=JSON.parse(document.getElementById('m-ui').textContent)
 function translate(){
  const control=document.querySelector('[data-yuchen-consent-settings]')
  if(control&&control.textContent!==settings)control.textContent=settings
  const banner=document.querySelector('[data-yuchen-consent-banner]')
  if(!banner||banner.dataset.localized)return
  banner.dataset.localized='1'
  banner.setAttribute('aria-label',settings)
  banner.querySelector('p').textContent=notice
  banner.querySelector('[data-consent-accept]').textContent=accept
  banner.querySelector('[data-consent-reject]').textContent=reject
  const a=banner.querySelector('[data-consent-policy]')
  a.href='privacy-policy.html'
  a.textContent=privacy
 }
 new MutationObserver(translate).observe(document.body,{childList:true,subtree:true})
 translate()
 const f=document.querySelector('form.contact-form')
 f.elements.whatsapp.placeholder=phone
 f.elements.whatsapp.title=phone+' (+…)'
 const result=f.querySelector('.form-success'),error=f.querySelector('.form-error')
 new MutationObserver(()=>{
  if(result.firstChild&&result.firstChild.nodeValue!==ok)result.firstChild.replaceWith(document.createTextNode(ok))
 }).observe(result,{childList:true})
 new MutationObserver(()=>{
  const msg=fail+' expresswater025@gmail.com'
  if(!error.hidden&&error.textContent!==msg)error.textContent=msg
 }).observe(error,{childList:true,attributes:true,attributeFilter:['hidden']})
})()
