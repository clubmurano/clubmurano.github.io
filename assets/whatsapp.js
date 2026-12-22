/* Botón flotante de WhatsApp de Club Murano.
   Para activarlo, escribe el número en WHATSAPP con código de país y sin espacios ni "+",
   por ejemplo '56912345678'. Mientras esté vacío, el botón muestra un aviso con el correo del club. */
(function(){
var WHATSAPP='';
var MENSAJE='Hola, quiero información sobre Club Murano.';
var css='.wa-btn{position:fixed;right:20px;bottom:20px;z-index:70;display:flex;align-items:center;gap:10px;height:58px;padding:0 20px 0 16px;border-radius:999px;background:#25D366;color:#fff;font:700 13px Archivo,system-ui,sans-serif;letter-spacing:.04em;text-decoration:none;box-shadow:0 10px 26px rgba(0,0,0,.35);border:0;cursor:pointer}'+
'.wa-btn svg{width:28px;height:28px;flex:none}.wa-btn:hover{background:#1ebe5b}.wa-btn:focus-visible{outline:3px solid #ffd21f;outline-offset:3px}'+
'.wa-tip{position:fixed;right:20px;bottom:88px;z-index:70;max-width:280px;background:#0a0a0a;color:#fff;border:2px solid #ff5a00;padding:12px 14px;font:14px/1.4 Archivo,system-ui,sans-serif;display:none}.wa-tip.show{display:block}.wa-tip a{color:#ff5a00}'+
'@media(max-width:600px){.wa-btn{right:14px;bottom:14px;width:56px;height:56px;padding:0;justify-content:center}.wa-btn span{display:none}.wa-tip{right:14px;bottom:80px}}'+
'@media print{.wa-btn,.wa-tip{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var icon='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3 29l7.3-1.9c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.7 12.7-12.6C28.8 8.6 23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.4 10.4 0 0 1-1.6-5.5C5.3 9.9 10.1 5.2 16 5.2s10.6 4.7 10.6 10.5S21.9 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4z"/></svg>';
var b;
if(WHATSAPP){b=document.createElement('a');b.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(MENSAJE);b.target='_blank';b.rel='noopener'}
else{b=document.createElement('button');b.type='button';
 var tip=document.createElement('div');tip.className='wa-tip';tip.setAttribute('role','status');
 tip.innerHTML='Muy pronto podrás escribirnos por WhatsApp. Mientras tanto, escríbenos a <a href="mailto:adm.clubmurano@gmail.com">adm.clubmurano@gmail.com</a>.';
 document.body.appendChild(tip);
 b.addEventListener('click',function(){tip.classList.toggle('show')});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')tip.classList.remove('show')})}
b.className='wa-btn';b.setAttribute('aria-label','Escríbenos por WhatsApp');b.innerHTML=icon+'<span>Escríbenos</span>';
b.addEventListener('click',function(){(window.dataLayer=window.dataLayer||[]).push({event:'contact_click',method:'whatsapp_flotante'})});
document.body.appendChild(b);
})();
