(async()=>{
const get=q=>document.querySelector(q),form=get('form'),code=get('#code'),notice=get('small'),stored='kontur-access-v2',via=location.hash.slice(1)
if(via)history.replaceState(null,'',location.pathname)
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
const load=async(secret,remember)=>{
 let pack
 try{
  const blob=await fetch('./pack.dat')
  if(!blob.ok)throw Error()
  const b=new Uint8Array(await blob.arrayBuffer())
  const k=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',new TextEncoder().encode(secret)),'AES-GCM',false,['decrypt'])
  pack=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))))
 }catch{notice.textContent='Не удалось открыть приложение. Проверь ключ и подключение к сети.';return}
 if(remember)localStorage.setItem(stored,secret)
 get('#lock').remove()
 const style=document.createElement('style');style.textContent=pack.css;document.head.append(style)
 document.body.innerHTML=pack.body
 window.konturReport=()=>{let doc=new DOMParser().parseFromString(pack.report,'text/html');doc.querySelector('.back').setAttribute('href','./');document.open();document.write('<!DOCTYPE html>'+doc.documentElement.outerHTML);document.close()}
 const script=document.createElement('script');script.textContent=pack.js;document.body.appendChild(script)
}
form.onsubmit=e=>{e.preventDefault();load(code.value.trim(),get('#remember').checked)}
const secret=via||localStorage.getItem(stored)
if(secret)await load(secret,false)
})()
