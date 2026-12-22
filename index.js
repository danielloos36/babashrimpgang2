window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
        createConfetti();
    }
});




function myFunction() {
var x = document.getElementById("navbar-collapsed");
if (x.style.top === "-20vh") {
  x.style.top = "3000px";
  updateIconFarbe();
  updateBurgerFarbe();
} else {
  x.style.top = "-20vh";
  // Seiten ohne Social-Icons (Impressum, Datenschutz) dürfen hier nicht abbrechen
  document.querySelectorAll(".icons").forEach(function(icon) {
    icon.style.fill = "#FAF2BD";
  });
  updateBurgerFarbe();
}
}
function linkClicked() {
    var x = document.getElementById("navbar-collapsed");
    x.style.top = "3000px";
    updateIconFarbe();
    updateBurgerFarbe();
}
function burgerIcon() {
    document.getElementsByClassName("bar1")[0].classList.toggle("change");
    document.getElementsByClassName("bar2")[0].classList.toggle("change");
    document.getElementsByClassName("bar3")[0].classList.toggle("change");
}
function burgerIcons() {
    document.getElementsByClassName("bar1")[0].classList.remove("change");
    document.getElementsByClassName("bar2")[0].classList.remove("change");
    document.getElementsByClassName("bar3")[0].classList.remove("change");
}

/*
      www.dakitec.de - Cookie Banner
      https://dakitec.de/blog/cookie-banner-selbst-erstellen
      Dieses Skript zeigt den Banner an, wenn er noch nicht bestätigt wurde
    */
      // var footerCookie = document.querySelector("#footer-cookie");
      // var footerCookieAccept = document.querySelector("#accept");
  
      // if (document.cookie.indexOf("dakitecCookieBanner=") == -1) {
      //   footerCookie.style.display = "block";
      // }
  
      // footerCookieAccept.onclick = function(e) {
      //   var cookieDate = new Date();
      //   cookieDate.setTime(new Date().getTime() + 31104000000);
  
      //   document.cookie = "dakitecCookieBanner = 1; path=/; secure; expires=" + cookieDate.toUTCString();
  
      //   footerCookie.style.display = "none";
      // };


// Läuft vor dem GSAP-Teil, damit es auch auf Seiten ohne GSAP
// (Impressum, Datenschutz) funktioniert.
// Social-Icons (unten rechts, fixiert) nur dann hell färben, wenn sie
// wirklich über einer dunklen Fläche liegen (Hero-Foto oder Footer).
// Ersetzt die frühere GSAP-Logik, die auf dem Handy Creme auf Creme ergab.
function updateIconFarbe() {
  var menu = document.getElementById("navbar-collapsed");
  if (menu && menu.style.top === "-20vh") return; // Menü offen: Farbe bleibt hell
  var leiste = document.querySelector(".social-icons");
  var icons = document.querySelectorAll(".icons");
  if (!leiste || !icons.length) return;
  var box = leiste.getBoundingClientRect();
  var mitte = box.top + box.height / 2;
  var dunkel = [".hero-image img", ".footer"].some(function(selektor) {
    var el = document.querySelector(selektor);
    if (!el) return false;
    var r = el.getBoundingClientRect();
    return r.top < mitte && r.bottom > mitte;
  });
  icons.forEach(function(icon) {
    icon.style.fill = dunkel ? "#FAF2BD" : "#090C06";
  });
}

// Prüft, ob die Mitte eines fixierten Elements über einer dunklen Fläche liegt
// (Hero-Foto oder Footer).
function liegtAufDunkel(el) {
  var b = el.getBoundingClientRect();
  var mitte = b.top + b.height / 2;
  return [".hero-image img", ".footer"].some(function(selektor) {
    var flaeche = document.querySelector(selektor);
    if (!flaeche) return false;
    var r = flaeche.getBoundingClientRect();
    return r.top < mitte && r.bottom > mitte;
  });
}

// Burger-Menü-Striche und Logo (beide fixiert): hell über dunklen Flächen,
// sonst schwarz. Gesteuert über eine CSS-Klasse, damit die Kreuz-Darstellung
// im geöffneten Menü (.change) nicht überschrieben wird.
// Zusätzlich: Logo wird klein, sobald gescrollt wurde.
function updateBurgerFarbe() {
  var menu = document.getElementById("navbar-collapsed");
  var menuOffen = !!(menu && menu.style.top === "-20vh");
  var burger = document.querySelector(".topnav .container");
  if (burger) burger.classList.toggle("auf-dunkel", liegtAufDunkel(burger));
  var logo = document.querySelector(".logo-link");
  if (logo) logo.classList.toggle("auf-dunkel", menuOffen || liegtAufDunkel(logo));
  document.documentElement.classList.toggle("logo-klein", window.scrollY > 30);
}
window.addEventListener("scroll", updateBurgerFarbe, { passive: true });
window.addEventListener("resize", updateBurgerFarbe);
window.addEventListener("load", updateBurgerFarbe);
updateBurgerFarbe();
window.addEventListener("scroll", updateIconFarbe, { passive: true });
window.addEventListener("resize", updateIconFarbe);
window.addEventListener("load", updateIconFarbe);
updateIconFarbe();


gsap.registerPlugin(ScrollTrigger);

if (document.querySelector(".hoerproben-child")) {
gsap.to(".hoerproben-child", {
  scrollTrigger: {
    trigger: '.hoerproben-child',
    toggleActions: 'play complete none none',
    start: 'top 70%',
  },
    opacity: 1,
    stagger: 0.2,
  },);
}

if (document.querySelector(".pressetext p")) {
gsap.from(".pressetext p", {
  scrollTrigger: {
    trigger: '.pressetext p',
    toggleActions: 'play complete none none',
    start: 'top 70%',
  },
    x: '-100%',
    opacity: 0,
    duration: 0.2,
  },);
}

if (document.querySelector(".livesession")) {
gsap.from(".livesession iframe", {
  scrollTrigger: {
    trigger: '.livesession',
    toggleActions: 'play complete none none',
    start: 'top 60%',
  },
    x: '+100%',
    opacity: 0,
    duration: 0.2,
  },);
}

gsap.from(".konzerttermine-vergangen li", {
  scrollTrigger: { 
    trigger: '.konzerttermine-vergangen',
    toggleActions: 'play complete none none',
    start: 'top 70%',
  },
    opacity: 0,
    ease: 'back',
    stagger: 0.1,
    duration: 1,
  },);

if (document.querySelector(".kontakt-parent")) {
gsap.from(".kontakt-child", {
  scrollTrigger: {
    trigger: '.kontakt-parent',
    toggleActions: 'play complete none none',
    start: 'top 70%',
  },
    opacity: 0,
    ease: 'back',
    stagger: 0.1,
    duration: 1,
  },);
}


var isHomepage = location.pathname === '/' || location.pathname.endsWith('/index.html');

if (isHomepage && document.querySelector(".hero")) {


}

tl = gsap.timeline({
  scrollTrigger: { 
    trigger: '.ueber-uns',
    toggleActions: 'play none none reverse',
    start: 'top bottom'
  },
  repeat: -1
  },);
  tl.to(".lampe", {
    rotation: -4,
    duration: 1.5,
    transformOrigin: "top center",
    ease: Power3. easeInOut,  
  },);
  tl.to(".lampe", {
    rotation: 4,
    duration: 1.5,
    transformOrigin: "top center",
    ease: Power3. easeInOut,  
  },);

  if (document.querySelector(".ueber-uns-page")) {
  tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.ueber-uns-page',
      toggleActions: 'play none none reverse',
      start: 'top bottom'
    },
    repeat: -1
    },);
    tl.to(".lampe", {
      rotation: -4,
      duration: 1.5,
      transformOrigin: "top center",
      ease: Power3. easeInOut,
    },);
    tl.to(".lampe", {
      rotation: 4,
      duration: 1.5,
      transformOrigin: "top center",
      ease: Power3. easeInOut,
    },);
  }

  tl = gsap.timeline({
    scrollTrigger: { 
      trigger: '.kontaktformular',
      toggleActions: 'play',
    },
    repeat: -1
    },);
    tl.to(".kk", {
      rotation: 360,
      duration: 25,
      transformOrigin: "center",
      ease: "none"
    },);
    tl = gsap.timeline({
      scrollTrigger: { 
        trigger: '.kontaktformular',
        toggleActions: 'play',
      },
      repeat: -1
      },);
      tl.to(".vwl", {
        rotation: -360,
        duration: 22,
        transformOrigin: "center",
        ease: "none"
      },);




var playBtn = document.getElementById('play'),
  play2Btn = document.getElementById('play-2'),
  play3Btn = document.getElementById('play-3'),
  play4Btn = document.getElementById('play-4'),
  mofa = document.getElementById('song-mofa')
  zweihundertsechs = document.getElementById('song-206')
  ichKannNix = document.getElementById('song-ich-kann-nix')
  werdIchNie = document.getElementById('song-werd-ich-nie')
	audios = document.getElementsByClassName('audio-1');
console.log(audios);

if (playBtn) {
if($(window).width() > 991)
{
playBtn.addEventListener('mouseover', function() {
[].forEach.call(audios, function(audio) {
  // do whatever
  audio.play();
});
}, false);

playBtn.addEventListener('mouseleave', function() {
  mofa.pause();
  mofa.currentTime = 0;
}, false);

play2Btn.addEventListener('mouseover', function() {
    zweihundertsechs.play();
}, false);

play2Btn.addEventListener('mouseleave', function() {
  zweihundertsechs.pause();
  zweihundertsechs.currentTime = 0;
}, false);

play3Btn.addEventListener('mouseover', function() {
  ichKannNix.play();
}, false);

play3Btn.addEventListener('mouseleave', function() {
  ichKannNix.pause();
  ichKannNix.currentTime = 0;
}, false);

play4Btn.addEventListener('mouseover', function() {
  werdIchNie.play();
}, false);

play4Btn.addEventListener('mouseleave', function() {
  werdIchNie.pause();
  werdIchNie.currentTime = 0;
}, false);
}
else {
playBtn.addEventListener('click', function() {
[].forEach.call(audios, function(audio) {
  // do whatever
  audio.play();
});
}, false);

playBtn.addEventListener('mouseleave', function() {
  mofa.pause();
  mofa.currentTime = 0;
}, false);

play2Btn.addEventListener('click', function() {
    zweihundertsechs.play();
}, false);

play2Btn.addEventListener('mouseleave', function() {
  zweihundertsechs.pause();
  zweihundertsechs.currentTime = 0;
}, false);

play3Btn.addEventListener('click', function() {
  ichKannNix.play();
}, false);

play3Btn.addEventListener('mouseleave', function() {
  ichKannNix.pause();
  ichKannNix.currentTime = 0;
}, false);

play4Btn.addEventListener('click', function() {
  werdIchNie.play();
}, false);

play4Btn.addEventListener('mouseleave', function() {
  werdIchNie.pause();
  werdIchNie.currentTime = 0;
}, false);
}
}