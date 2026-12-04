// Rastreamento das páginas de pós-compra (obrigado/upsell e downsell). Só IDs públicos.
// O evento de compra (Purchase) é enviado pela Kiwify, não por estas páginas.
(function (S) {
  if (location.hostname !== '365-receitas-lac.vercel.app') return;
  if (S.META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('set', 'autoConfig', false, S.META_PIXEL_ID); fbq('init', S.META_PIXEL_ID); fbq('track', 'PageView');
    fbq('trackCustom', 'VisualizouOferta', {pagina: S.PAGINA});
  }
  if (S.CLARITY_ID) {(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",S.CLARITY_ID);}
  if (S.GA_ID) { var g=document.createElement('script'); g.async=true; g.src='https://www.googletagmanager.com/gtag/js?id='+S.GA_ID; document.head.appendChild(g);
    window.dataLayer=window.dataLayer||[]; window.gtag=function(){dataLayer.push(arguments)}; gtag('js', new Date()); gtag('config', S.GA_ID, {page_title: S.PAGINA}); }
})(window.SVA);
