/*==================================================
        PORTFOLIO SCRIPT - PART 1
==================================================*/


/*=========================================
        SELECT ELEMENTS
=========================================*/

const header = document.querySelector(".header");
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const scrollTopBtn = document.querySelector(".scroll-top");
const progressBar = document.querySelector(".progress-scroll");
const sections = document.querySelectorAll("section");


/*=========================================
        STICKY HEADER
=========================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.08)";
        header.style.background = "rgba(255,255,255,.95)";

    } else {

        header.style.boxShadow = "none";
        header.style.background = "rgba(255,255,255,.85)";

    }

});


/*=========================================
        MOBILE MENU
=========================================*/

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show-menu");

});


/*=========================================
        CLOSE MENU AFTER CLICK
=========================================*/

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show-menu");

    });

});


/*=========================================
        ACTIVE NAVIGATION
=========================================*/

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*=========================================
        SCROLL TO TOP BUTTON
=========================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.style.opacity = "1";
        scrollTopBtn.style.visibility = "visible";

    } else {

        scrollTopBtn.style.opacity = "0";
        scrollTopBtn.style.visibility = "hidden";

    }

});


scrollTopBtn.addEventListener("click", (e) => {

    e.preventDefault();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=========================================
        SCROLL PROGRESS BAR
=========================================*/

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});


/*=========================================
        SMOOTH SCROLL
=========================================*/

navLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const id = this.getAttribute("href");

        const section = document.querySelector(id);

        window.scrollTo({

            top: section.offsetTop - 70,

            behavior: "smooth"

        });

    });

});

/*==================================================
        PORTFOLIO SCRIPT - PART 2
==================================================*/


/*=========================================
        DARK / LIGHT THEME
=========================================*/

const themeBtn = document.getElementById("theme-btn");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

    themeBtn.classList.remove("ri-moon-line");
    themeBtn.classList.add("ri-sun-line");

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {

        themeBtn.classList.remove("ri-moon-line");
        themeBtn.classList.add("ri-sun-line");

        localStorage.setItem("portfolio-theme", "dark");

    } else {

        themeBtn.classList.remove("ri-sun-line");
        themeBtn.classList.add("ri-moon-line");

        localStorage.setItem("portfolio-theme", "light");

    }

});


/*=========================================
        AUTO CLOSE MOBILE MENU
=========================================*/

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show-menu");

    });

});


/*=========================================
        HEADER BLUR EFFECT
=========================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.backdropFilter = "blur(18px)";
        header.style.webkitBackdropFilter = "blur(18px)";

    } else {

        header.style.backdropFilter = "blur(10px)";
        header.style.webkitBackdropFilter = "blur(10px)";

    }

});


/*=========================================
        ACTIVE LINK CLICK EFFECT
=========================================*/

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/*=========================================
        PAGE LOADER EFFECT
=========================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const x = e.clientX - this.offsetLeft;
        const y = e.clientY - this.offsetTop;

        ripple.style.left = x + "px";
        ripple.style.top = y + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/*=========================================
        IMAGE HOVER EFFECT
=========================================*/

const images = document.querySelectorAll(".project-card img, .hero-image img, .about-image img");

images.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.05)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});


/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log("%cPortfolio Developed by Kaushik 🚀",
"color:#2563EB;font-size:18px;font-weight:bold;");

/*=========================================
        PORTFOLIO SCRIPT - PART 3
=========================================*/


/*=========================================
        COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter-box h2");

const startCounter = () => {

    counters.forEach(counter => {

        const target = parseInt(counter.innerText);

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.ceil(count) + "+";

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target + "+";

            }

        };

        updateCounter();

    });

};


/*=========================================
        COUNTER OBSERVER
=========================================*/

const counterSection = document.querySelector(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter();

            counterObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.5
});

counterObserver.observe(counterSection);


/*=========================================
        SKILL BAR ANIMATION
=========================================*/

const skillBars = document.querySelectorAll(".progress");

const skillObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="scaleX(1)";

        }

    });

},{
    threshold:.4
});

skillBars.forEach(bar=>{

    bar.style.transform="scaleX(0)";

    bar.style.transformOrigin="left";

    bar.style.opacity="0";

    bar.style.transition="1.5s ease";

    skillObserver.observe(bar);

});


/*=========================================
        SCROLL REVEAL
=========================================*/

const revealItems = document.querySelectorAll(

".about,.skills,.education,.services,.projects,.experience,.resume,.counter,.contact"

);

const revealObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.15
});

revealItems.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(70px)";

    item.style.transition=".8s ease";

    revealObserver.observe(item);

});


/*=========================================
        PROJECT CARD HOVER
=========================================*/

const cards=document.querySelectorAll(".project-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((y-rect.height/2)/18);

const rotateY=((rect.width/2-x)/18);

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(1000px) rotateX(0) rotateY(0)";

});

});


/*=========================================
        HERO FADE
=========================================*/

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

const value=window.scrollY;

hero.style.opacity=1-value/900;

});


/*=========================================
        NAVBAR ACTIVE SHADOW
=========================================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>150){

header.classList.add("header-active");

}else{

header.classList.remove("header-active");

}

});

/*==================================================
        PORTFOLIO SCRIPT - PART 4
==================================================*/


/*=========================================
        TYPING EFFECT
=========================================*/

const typingElement = document.querySelector(".hero-content h2");

const words = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer",
    "UI / UX Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typingEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typingEffect, deleting ? 50 : 100);

}

typingEffect();


/*=========================================
        FLOATING HERO IMAGE
=========================================*/

const heroImage = document.querySelector(".hero-image img");

function floatingImage() {

    heroImage.animate([
        {
            transform: "translateY(0px)"
        },
        {
            transform: "translateY(-18px)"
        },
        {
            transform: "translateY(0px)"
        }

    ], {

        duration: 3500,

        iterations: Infinity

    });

}

floatingImage();


/*=========================================
        PARALLAX EFFECT
=========================================*/

window.addEventListener("mousemove", (e) => {

    let x = (window.innerWidth - e.pageX) / 90;

    let y = (window.innerHeight - e.pageY) / 90;

    heroImage.style.transform =
        `translate(${x}px,${y}px)`;

});


/*=========================================
        LAZY IMAGE EFFECT
=========================================*/

const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "scale(1)";

        }

    });

});

images.forEach(img => {

    img.style.opacity = "0";

    img.style.transform = "scale(.9)";

    img.style.transition = ".8s";

    imageObserver.observe(img);

});


/*=========================================
        BUTTON HOVER SCALE
=========================================*/

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});


/*=========================================
        PAGE LOAD ANIMATION
=========================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = ".8s";

        document.body.style.opacity = "1";

    }, 150);

});


/*=========================================
        PERFORMANCE
=========================================*/

window.addEventListener("resize", () => {

    console.clear();

});


/*=========================================
        COPYRIGHT
=========================================*/

console.log(
"%cPortfolio Designed & Developed by Kaushik 🚀",
"font-size:20px;color:#2563EB;font-weight:bold;"
);