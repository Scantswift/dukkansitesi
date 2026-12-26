/* Örnek siteyi dükkânın kendi adıyla açar. Link: ornek/<sektör>/?<ad>.<ilçe>.<harf>  ör. ?sen-kasap.fatih.8
   <harf>: c g i o s u harflerinden hangilerinin ç ğ ı ö ş ü olduğunu 5'erli bitle tutar. Link yoksa sayfa olduğu gibi kalır. */
(function(){
 var TEL="905419722563",m=location.search.slice(1).split("&")[0].toLowerCase().match(/^([a-z0-9_-]{2,60})\.([a-z0-9-]{2,30})(?:\.([0-9a-v]{0,12}))?$/);
 if(!m)return;
 var CIFT={c:"ç",g:"ğ",i:"ı",o:"ö",s:"ş",u:"ü"},n=0,bit=function(k){var c=(m[3]||"")[Math.floor(k/5)];return c?parseInt(c,32)>>(k%5)&1:0};
 function coz(s){return s.split("").map(function(c){return CIFT[c]?(bit(n++)?CIFT[c]:c):c}).join("").split("-").filter(Boolean)
  .map(function(w){w=w.replace(/_/g,"’");return w==="ve"?w:w[0].toLocaleUpperCase("tr")+w.slice(1)}).join(" ")}
 var ad=coz(m[1]),ilce=coz(m[2]);
 function in_(s){var v=s.toLocaleLowerCase("tr").match(/[aeıioöuü]/g),h=v?v[v.length-1]:"i",u={a:"ı",ı:"ı",e:"i",i:"i",o:"u",u:"u",ö:"ü",ü:"ü"}[h];
  return s+"'"+(/[aeıioöuü]$/i.test(s)?"n":"")+u+"n"}
 window.KISI={ad:ad,ilce:ilce};
 function hepsi(q,f){Array.prototype.forEach.call(document.querySelectorAll(q),f)}
 function kur(){
  document.title=ad+" · "+ilce;
  hepsi("[data-k]",function(e){var k=e.dataset.k;
   e.textContent=k==="ad"?ad:k==="ilce"?ilce:k==="ilcenin"?in_(ilce):k==="serit"?ad+" için hazırlanmış örnek taslak. Fiyat, saat ve bilgiler temsilidir.":e.textContent});
  hepsi("[data-k-yaz]",function(e){e.textContent=e.dataset.kYaz});
  hepsi("[data-k-sil]",function(e){e.remove()});
  hepsi(".logo",function(e){e.style.fontSize=ad.length>22?"15px":ad.length>14?"17px":"";e.style.lineHeight="1.1";e.style.whiteSpace="normal";e.style.minWidth="0";e.style.flex="1 1 auto"});
  hepsi("iframe[title=Harita]",function(e){e.src="https://maps.google.com/maps?q="+encodeURIComponent(ilce)+"&z=13&output=embed"});
  hepsi("a[href*='maps.google']",function(e){e.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(ad+" "+ilce)});
  var k=document.createElement("section");k.setAttribute("style","padding:0 16px;border:0");
  k.innerHTML='<div style="max-width:640px;margin:34px auto;padding:26px 22px;border-radius:20px;background:#fff;color:#14171c;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.18);text-align:left">'
   +'<div style="font-size:22px;font-weight:800;line-height:1.25"></div><p style="margin:10px 0 16px;font-size:16px;line-height:1.5;color:#3d434c">Bu bir taslak. Beğenirseniz kendi fotoğraflarınız, fiyatlarınız ve saatlerinizle sitenizi oluşturmak için bu siteyi yapan <b>Berat Bozacı</b> ile iletişime geçin. Ödeme, site yayına girince. Denerken gönderdiğiniz mesajlar da şimdilik bana düşer.</p>'
   +'<a target="_blank" rel="noopener" style="display:block;text-align:center;background:#1c7d47;color:#fff;font-weight:700;font-size:16px;padding:15px;border-radius:12px;text-decoration:none">WhatsApp\'tan Berat\'a yazın</a>'
   +'<p style="margin:14px 0 0;font-size:14px;color:#5a616b">Yayındaki gerçek bir iş: <a href="https://ozlemkuafor.com" target="_blank" rel="noopener" style="color:#1f5fd0;font-weight:700">ozlemkuafor.com</a></p></div>';
  k.querySelector("div div").textContent=ad+" için gerçeğini yapalım mı?";
  k.querySelector("a").href="https://wa.me/"+TEL+"?text="+encodeURIComponent("Merhaba, "+ad+" için hazırladığınız örnek siteye baktım, gerçeğini konuşalım.");
  var f=document.querySelector("body>footer")||document.querySelector("footer");f?f.parentNode.insertBefore(k,f):document.body.appendChild(k);
 }
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",kur):kur();
})();
