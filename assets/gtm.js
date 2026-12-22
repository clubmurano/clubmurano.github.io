/* ============================================================
   GOOGLE TAG MANAGER · Club Murano
   Contenedores que carga el sitio. Dueño: Club Deportivo Murano.
   Para CAMBIAR un contenedor: reemplaza el código entre comillas.
   Para QUITAR uno: borra su línea. Para AGREGAR: copia una línea.
   El cambio se aplica a todas las páginas del sitio.
   ============================================================ */
var GTM_IDS = [
  'GTM-MHH3D9TN',
  'GTM-KJ7PMDQ8'
];

(function(w,d){
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
  GTM_IDS.forEach(function(id){
    if(!/^GTM-[A-Z0-9]+$/.test(id)) return;
    var j = d.createElement('script');
    j.async = true;
    j.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
    d.head.appendChild(j);
  });
})(window, document);
