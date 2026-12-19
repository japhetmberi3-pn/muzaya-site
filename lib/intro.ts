// Script de l'écran d'introduction (voir IntroSplash dans components/site/fx.tsx).
/**
 * Script qui décide si l'intro se joue : il est injecté dans le HTML initial par
 * <Script strategy="beforeInteractive"> (app/layout.tsx), car une balise <script> rendue
 * par un composant React n'est jamais exécutée lors d'une navigation côté client.
 * - intro déjà vue, arrivée sur une autre page, ou animations réduites → masquée tout de suite ;
 * - sinon elle se joue, puis elle est masquée pour le reste de la session
 *   (y compris en revenant sur l'accueil par un lien interne).
 * - garde `__mzIntro` : Next peut réexécuter le script à l'hydratation ; sans elle,
 *   ce second passage croirait l'intro déjà vue et la couperait au bout d'une seconde.
 */
export const introScript = `try{if(window.__mzIntro===undefined){var h=function(){if(document.getElementById("mz-intro-off"))return;var s=document.createElement("style");s.id="mz-intro-off";s.textContent=".intro{display:none!important}";document.head.appendChild(s)};var seen=sessionStorage.getItem("mz-intro");var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;sessionStorage.setItem("mz-intro","1");if(seen||reduce||location.pathname!=="/"){window.__mzIntro=false;h()}else{window.__mzIntro=true;setTimeout(h,3200)}}}catch(e){}`;
