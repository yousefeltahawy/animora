// ==========================
// GOLD PARTICLES
// ==========================

const particlesContainer =
document.createElement("div");

particlesContainer.className =
"particles-container";

document.body.appendChild(
particlesContainer
);

for (let i = 0; i < 35; i++) {

    const particle =
    document.createElement("span");

    particle.className =
    "particle";

    particle.style.left =
    Math.random() * 100 + "vw";

    particle.style.top =
    Math.random() * 100 + "vh";

    particle.style.animationDelay =
    Math.random() * 8 + "s";

    particle.style.animationDuration =
    6 + Math.random() * 8 + "s";

    particle.style.opacity =
    Math.random();

    particlesContainer
    .appendChild(particle);

}

// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

const navbar =
document.querySelector(".navbar");

window.addEventListener(
"scroll",
() => {

    if (window.scrollY > 20) {

        navbar.style.background =
        "rgba(0,0,0,.88)";

        navbar.style.borderBottom =
        "1px solid rgba(212,175,55,.12)";

    } else {

        navbar.style.background =
        "rgba(0,0,0,.55)";

    }

}
);

// ==========================
// HERO FLOATING EFFECT
// ==========================

const heroBox =
document.querySelector(".hero-box");

if(heroBox){

window.addEventListener(
"mousemove",
(e)=>{

    const x =
    (window.innerWidth/2 - e.clientX)
    / 45;

    const y =
    (window.innerHeight/2 - e.clientY)
    / 45;

    heroBox.style.transform =
    `translate(${x}px, ${y}px)`;

});
}

// ==========================
// SCROLL REVEAL
// ==========================

const revealElements =
document.querySelectorAll(
".card, .section-title"
);

function reveal(){

    revealElements.forEach(
    el=>{

        const top =
        el.getBoundingClientRect().top;

        if(top <
        window.innerHeight - 80){

            el.style.opacity = "1";

            el.style.transform =
            "translateY(0)";
        }

    });
}

window.addEventListener(
"scroll",
reveal
);

window.addEventListener(
"load",
()=>{

    reveal();

    revealElements.forEach(
    el=>{

        el.style.opacity = "0";

        el.style.transform =
        "translateY(40px)";

        el.style.transition =
        "all .9s ease";
    });

});