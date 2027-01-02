'use strict';
/* Weertje Reis: de landen. Een nieuw land = een regel hier, een bestand land-xx.js, een plaatje land-xx.png en beide in de lijst van sw.js.
   k: hoofdkleur, kd: knopkleur in donker, vul en we: lichte vlakken, wk: tijdvak op de kaart, wh: kaartknop onder de muis, v: verloop op de landkaart. oud: opslag van de vroegere losse app */
const LANDEN=[
 {id:'cr',naam:['Costa Rica','Costa Rica'],plek:'San José',cc:'CR',tz:'America/Costa_Rica',oud:'wreis-',k:'#1f6a58',kd:'#4d6168',vul:'#edf4f1',we:'#e2eee8',wk:'#17503fe8',wh:'#e3e9e8',v:'#14503f,#2b806a'},
 {id:'nz',naam:['Nieuw-Zeeland','New Zealand'],plek:'Auckland',cc:'NZ',tz:'Pacific/Auckland',oud:'wnz-',k:'#a8481a',kd:'#8a4526',vul:'#faf0ea',we:'#f7e6dc',wk:'#873a14e8',wh:'#f3e4db',v:'#a8481a,#d2691e'}];
const LPRE='wlanden-',landvan=id=>LANDEN.find(l=>l.id==id)||LANDEN[0];
/* de kleuren van het land staan al goed voordat er iets getekend wordt */
const landkleur=id=>{const l=landvan(id),c=l.k.slice(1),e=document.documentElement;let s=document.getElementById('lkl');if(!s){s=document.createElement('style');s.id='lkl';s.setAttribute('data-w','');document.head.append(s)}
 s.textContent=`:root:root{--fill:light-dark(color-mix(in srgb,#000 var(--pl),${l.vul}),color-mix(in srgb,var(--td) var(--pd),#212a2d));--hd:light-dark(${l.k},color-mix(in srgb,var(--td) var(--pd),#12181a));--key:light-dark(${l.k},${l.kd});--we:light-dark(color-mix(in srgb,#000 var(--pl),${l.we}),color-mix(in srgb,var(--td) var(--pd),#273338));--wk:light-dark(${l.wk},#17252be6);--wh:light-dark(${l.wh},#33424a);--knop:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='52'%3E%3Crect x='8.500' y='3' width='11' height='46' rx='5.500' fill='%23fff' stroke='%23${c}' stroke-width='2.500'/%3E%3C/svg%3E");--knopd:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='11'%3E%3Crect x='4' y='.5' width='20' height='10' rx='5' fill='%23fff' stroke='%23${c}' stroke-width='1.500'/%3E%3C/svg%3E")}`;e.dataset.land=l.id};
{let id;try{id=JSON.parse(localStorage.getItem(LPRE+'set')||'{}').land}catch{}window.LAND0=landvan(id).id;landkleur(LAND0)}
