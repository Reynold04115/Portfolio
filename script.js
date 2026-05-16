document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Terminal Boot-Up Sequence
    const bootSequence = [
        "INITIALIZING RD_SYSTEMS...",
        "LOADING FRONTEND MODULES...",
        "LOADING BACKEND ARCHITECTURE...",
        "ESTABLISHING SECURE CONNECTION...",
        "ACCESS GRANTED."
    ];
    const bootText = document.getElementById("boot-text");
    let bootStep = 0;
    
    const bootInterval = setInterval(() => {
        if (bootStep < bootSequence.length) {
            bootText.innerText = `> ${bootSequence[bootStep]}_`;
            bootStep++;
        } else {
            clearInterval(bootInterval);
            const preloader = document.getElementById("preloader");
            preloader.style.opacity = '0';
            preloader.style.transition = 'opacity 0.8s ease';
            setTimeout(() => {
                preloader.remove();
                initAnimations(); // Start animations after boot
            }, 800);
        }
    }, 450);

    // 2. Initialize Background Particles
    particlesJS("particles-js", {
        particles: {
            number: { value: 40, density: { enable: true, value_area: 800 } },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: { value: 0.2, random: true },
            size: { value: 2, random: true },
            line_linked: { enable: false },
            move: { enable: true, speed: 0.5, direction: "top", random: true, out_mode: "out" }
        },
        retina_detect: true
    });

    // 3. Full-Screen Overlay Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const overlayMenu = document.getElementById("overlay-menu");
    const menuLinks = document.querySelectorAll(".menu-link");
    let menuOpen = false;

    function toggleMenu() {
        menuOpen = !menuOpen;
        if (menuOpen) {
            overlayMenu.classList.remove("hidden");
            // Slight delay to allow display block to apply before fading in
            setTimeout(() => overlayMenu.classList.remove("opacity-0"), 10);
            
            // Transform hamburger to 'X' (Optional animation logic)
            menuBtn.children[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            menuBtn.children[1].style.transform = "rotate(-45deg) translate(5px, -5px)";
        } else {
            overlayMenu.classList.add("opacity-0");
            setTimeout(() => overlayMenu.classList.add("hidden"), 500);
            
            // Revert hamburger
            menuBtn.children[0].style.transform = "none";
            menuBtn.children[1].style.transform = "none";
        }
    }

    menuBtn.addEventListener("click", toggleMenu);
    // Close menu when clicking a link
    menuLinks.forEach(link => link.addEventListener("click", toggleMenu));


    // 4. Update Right-Side Nav Dots on Scroll
    const sections = document.querySelectorAll("section");
    const navDots = document.querySelectorAll(".side-dot");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute("id");
            }
        });

        navDots.forEach(dot => {
            dot.classList.remove("bg-[#00ff66]");
            dot.classList.add("bg-gray-600");
            if (dot.getAttribute("href") === `#${current}`) {
                dot.classList.remove("bg-gray-600");
                dot.classList.add("bg-[#00ff66]");
            }
        });
    });

    // 5. GSAP ScrollReveal Animations
    gsap.registerPlugin(ScrollTrigger);

    function initAnimations() {
        const revealElements = document.querySelectorAll(".reveal-up");
        
        revealElements.forEach((el) => {
            gsap.fromTo(el, 
                { autoAlpha: 0, y: 50 },
                { 
                    duration: 1, 
                    autoAlpha: 1, 
                    y: 0, 
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%", // Triggers when element is 85% down the screen
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
    }
});