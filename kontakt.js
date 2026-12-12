/* Formularz „Kim jesteś?” (składa wiadomość do WhatsAppa / e-maila — strona nie ma serwera)
   oraz zdarzenia GoatCounter dla oferty dla projektantów (bez danych osobowych, bez treści projektów i nazw plików). */
(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* ---- zdarzenia ---- */
  function ev(nazwa,proby){
    proby=proby||0;
    var gc=window.goatcounter;
    if(gc&&typeof gc.count==="function"){ try{ gc.count({path:nazwa,title:nazwa,event:true}); }catch(e){} return; }
    if(proby<20) setTimeout(function(){ev(nazwa,proby+1)},300);
  }
  window.wyceniarzZdarzenie=ev;
  $$("[data-ev]").forEach(function(el){ el.addEventListener("click",function(){ ev(el.getAttribute("data-ev")); }); });
  if(document.body.hasAttribute("data-oferta-projektanci")) ev("designer_offer_view");

  /* ---- formularz ---- */
  var F=$("#kform"); if(!F) return;
  var rola=$("#k-rola"), uslugiBox=$("#k-uslugi"), blad=$("#k-blad"), start=false;
  var NR="48510864253", MAIL="kontakt@wyceniarz.pl";
  function czyProjektant(){ return rola.value==="Projektant / architekt wnętrz"; }
  function pokazUslugi(){ uslugiBox.hidden=!czyProjektant(); }
  function tekst(){
    var t=["Dzień dobry,",""];
    t.push("Kim jestem: "+rola.value);
    var im=$("#k-imie").value.trim(); if(im) t.push("Imię / firma / pracownia: "+im);
    if(czyProjektant()){
      var u=$$("input[name=usluga]:checked",F).map(function(i){return i.value});
      if(u.length) t.push("Czego potrzebuję: "+u.join(", "));
    }
    var o=$("#k-opis").value.trim(); if(o){ t.push(""); t.push(o); }
    t.push(""); t.push("Pliki (projekt, wizualizacje, rzuty) dołączę do tej wiadomości.");
    return t.join("\n");
  }
  function sprawdz(){
    if(!rola.value){ blad.textContent="Wybierz, kim jesteś — dzięki temu odpowiem od razu na temat."; rola.focus(); return false; }
    blad.textContent=""; return true;
  }
  function poczatek(){ if(!start && czyProjektant()){ start=true; ev("designer_form_start"); } }
  rola.addEventListener("change",function(){ pokazUslugi(); poczatek(); });
  F.addEventListener("input",function(e){ if(e.target!==rola) poczatek(); });
  F.addEventListener("change",function(e){ if(e.target!==rola) poczatek(); });
  function kliknieto(co){ if(czyProjektant()) ev("designer_"+co+"_click"); }   /* sama próba otwarcia aplikacji — nie potwierdzenie wysłania */
  $("#wa",F).addEventListener("click",function(){
    if(!sprawdz()) return;
    window.open("https://wa.me/"+NR+"?text="+encodeURIComponent(tekst()),"_blank","noopener"); kliknieto("whatsapp");
  });
  $("#mail",F).addEventListener("click",function(){
    if(!sprawdz()) return;
    var temat=czyProjektant()?"Współpraca – projektant / architekt wnętrz":"Zapytanie – "+rola.value;
    location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(temat)+"&body="+encodeURIComponent(tekst()); kliknieto("email");
  });
  /* wstępny wybór z adresu: #kontakt?rola=projektant nie jest potrzebne — domyślną rolę ustawia atrybut data-rola */
  var dom=F.getAttribute("data-rola"); if(dom){ rola.value=dom; }
  pokazUslugi();
})();

/* dolny pasek nie zasłania formularza, gdy ten jest na ekranie */
(function(){
  var f=document.getElementById("kform"), pasek=document.getElementById("pasek");
  if(!f||!pasek||!("IntersectionObserver" in window)) return;
  new IntersectionObserver(function(es){ es.forEach(function(e){ pasek.classList.toggle("ukryty",e.isIntersecting); }); },{threshold:0.05}).observe(f);
})();
