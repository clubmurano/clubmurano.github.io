/* ============================================================
   PLANILLA DE GOOGLE · Club Murano
   Pega aquí el ID de la planilla de Google Sheets del club.
   El ID es la parte larga del enlace, entre /d/ y /edit:
   https://docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit
   La planilla debe estar compartida como "Cualquier persona con el enlace: Lector".
   Vacío = la página usa los datos que tiene escritos en el código.
   ============================================================ */
var SHEET_ID = '';

window.MuranoHoja = function(pestana){
  if(!SHEET_ID) return Promise.resolve(null);
  var url='https://docs.google.com/spreadsheets/d/'+encodeURIComponent(SHEET_ID)+'/gviz/tq?tqx=out:csv&headers=1&sheet='+encodeURIComponent(pestana)+'&_='+Math.floor(Date.now()/60000);
  return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).then(function(t){
    var rows=parseCSV(t); if(!rows.length) return [];
    var h=rows.shift().map(function(x){return norm(x)});
    return rows.map(function(r){var o={};h.forEach(function(k,i){o[k]=(r[i]||'').trim()});return o})
      .filter(function(o){return Object.keys(o).some(function(k){return o[k]})});
  }).catch(function(e){console.warn('Planilla: no se pudo leer la pestaña '+pestana,e);return null});
};
/* nombres de columna sin tildes ni mayúsculas: "Años de nacimiento" -> "anos de nacimiento" */
function norm(s){return String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
window.MuranoHoja.norm=norm;
window.MuranoHoja.esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
function parseCSV(t){var out=[],row=[],f='',q=false;for(var i=0;i<t.length;i++){var c=t[i];
  if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
  else if(c=='"')q=true;else if(c==','){row.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;row.push(f);out.push(row);row=[];f=''}else f+=c}
  if(f||row.length){row.push(f);out.push(row)}return out}
