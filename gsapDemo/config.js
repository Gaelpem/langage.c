gsap.registerPlugin(ScrollTrigger);

const crea = document.querySelector('.crea')
const background = document.querySelector('.background')
const cta = document.querySelector('.cta')
const titre1 = document.querySelector('.titre1')
const titre2 = document.querySelector('.titre2')
const titre3 = document.querySelector('.titre3')
const titre4 = document.querySelector('.titre4')
const titre5 = document.querySelector('.titre5')
const mentionLegale =  document.querySelector('.mention_legale')


      // Parti URL
      const params = new URLSearchParams(window.location.search);
      const bgType = params.get("custom_bg"); // "image" ou "color"
      
      // 2. On définit les 2 options de fond
      const backgroundImage = "offer/bg.jpg";
      const backgroundColor = "#5FB4E9";
      
      // 3. On applique selon la valeur du paramètre
      if (bgType === "image") {
        const bgDiv = document.querySelector(".background");
        bgDiv.style.backgroundImage = `url(${backgroundImage})`;
        bgDiv.style.backgroundSize = "cover";
        bgDiv.style.backgroundPosition = "center";
      } 
      else if (bgType === "color") {
        const bgDiv = document.querySelector(".background");
        bgDiv.style.background = backgroundColor;
      } 
      else {
        document.body.style.background = " "; // par défaut
      }

const params0 = new URLSearchParams(location.search);
const storeName = params0.get("store_name");          // ex: ?store_name=Paris
const cityEl = document.getElementById("city_name");
const ctaBtn = document.getElementById("cta");

if (cityEl) {
    cityEl.textContent = storeName || "";
 }   // insère la ville
if (ctaBtn && storeName) {
  ctaBtn.setAttribute("aria-label", `Story name à ${storeName}`); // accessibilité
}

      
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: 'crea', // déclenche la timeline quand la section entre dans la vue
        start: 'top 80%',
        end: 'bottom 90%',
        toggleActions: 'restart none none none',
      
        scroller : '.container'
      }
})

tl.from(background, { 
    yPercent: -100, 
    opacity: 0, 
    duration: 1, 
    ease: "power2.out",
  })

  tl.from(titre1, {
    yPercent: 100, 
    opacity: 0, 
    duration: 1, 
    ease: "power2.out",
  })


  tl.from(titre2, {
   xPercent : -100, 
    opacity: 0, 
    duration: 1, 
    ease: "power2.out",
  })

  tl.from(titre3, {
    xPercent : 100, 
    opacity: 0, 
    duration: 1, 
    ease: "power2.out",
  })

  tl.from(cta, {
    yPercent : 100, 
    opacity: 0, 
    duration: 1, 
    ease: "power2.out",
  })


    tl.from('.persos-container > div ', {
    xPercent : 100, 
    opacity: 0, 
    duration: 1, 
    ease: "power2.out",
    })

    // Attendre un peu puis faire disparaître titre3
    tl.to(titre3, {
         
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
        delay: 1 // délai avant que titre3 disparaisse
    })
    

    // on fait apparaitre le titre4
    tl.fromTo(titre4,
        { xPercent: 100, autoAlpha: 0 },
        
        { xPercent: 0,   autoAlpha: 1, duration: 1, ease: "power2.out" }
      );
      
    // on fait apparaitre le titre5
      tl.fromTo(titre5,
        { xPercent: -100, autoAlpha: 0 },
        { xPercent: 0,    autoAlpha: 1, duration: 1, ease: "power2.out" }
      );

tl.from(mentionLegale,{
     yPercent : 100, 
     opacity: 0, 
    duration: 1, 
    ease: "power2.out",
})