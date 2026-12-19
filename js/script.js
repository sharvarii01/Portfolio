const html = document.documentElement;
const body = document.body;
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const progressBar = document.getElementById("scrollProgress");
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const cursorGlow = document.getElementById("cursorGlow");

// Entry animation
body.classList.add("loaded");

// GSAP registration
if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
}

// Theme handling
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "light" || storedTheme === "dark") {
    html.setAttribute("data-theme", storedTheme);
} else {
    html.setAttribute("data-theme", "light");
}

function syncThemeIcon() {
    const icon = themeToggle.querySelector("i");
    if (html.getAttribute("data-theme") === "light") {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

syncThemeIcon();

themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncThemeIcon();
});

// Mobile menu
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Scroll indicators
function updateScrollIndicators() {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

    progressBar.style.width = `${progress}%`;

    if (scrollTop > 460) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
}

window.addEventListener("scroll", updateScrollIndicators, { passive: true });
updateScrollIndicators();

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Active section observer
const sections = [...document.querySelectorAll("main section")];
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            document.querySelectorAll(".nav-links a, .nav-right a").forEach((link) => {
                const href = link.getAttribute("href");
                if (href && href.startsWith("#")) {
                    link.classList.toggle(
                        "active",
                        href === `#${entry.target.id}`
                    );
                }
            });
        });
    },
    { threshold: 0.3 }
);

sections.forEach((section) => sectionObserver.observe(section));

// GSAP entrance and scroll animations
if (window.gsap) {
    // Subtle staggered entrance for hero copy
    gsap.from(".hero-copy > *", {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15
    });

    // Subtle entrance for hero panel
    gsap.from(".hero-panel", {
        y: 20,
        opacity: 0,
        duration: 0.9,
        delay: 0.3,
        ease: "power3.out"
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const revealDistance = isMobile ? 12 : 20;
    const revealDuration = isMobile ? 0.7 : 0.85;
    const revealStagger = isMobile ? 0.1 : 0.14;

    const revealSelector = [
        "h1",
        "h2",
        "h3",
        "p",
        ".btn",
        ".btn-text",
        ".project-actions a",
        ".project-tech span",
        ".cert-year",
        ".cert-row-link",
        ".timeline-item span",
        ".contact-copy a",
        ".social-links a"
    ].join(", ");

    if (prefersReducedMotion) {
        gsap.set(revealSelector, { autoAlpha: 1, y: 0, clearProps: "all" });
    } else {
        gsap.utils.toArray("main .section").forEach((section) => {
            if (section.id === "certificates") {
                return;
            }
            const textTargets = section.querySelectorAll(revealSelector);
            if (!textTargets.length) {
                return;
            }

            gsap.set(textTargets, {
                autoAlpha: 0,
                y: revealDistance,
                force3D: true
            });

            gsap.to(textTargets, {
                autoAlpha: 1,
                y: 0,
                duration: revealDuration,
                stagger: revealStagger,
                ease: "power2.out",
                overwrite: "auto",
                clearProps: "willChange",
                scrollTrigger: {
                    trigger: section,
                    start: "top 82%",
                    once: true
                }
            });
        });

        // Dedicated choreographed entrance for Certificates section
        const certSection = document.getElementById("certificates");
        if (certSection) {
            const certHeaderTargets = certSection.querySelectorAll(".eyebrow, .section-heading h2, .cert-subtitle, .cert-stat, .cert-toolbar");
            gsap.fromTo(
                certHeaderTargets,
                { autoAlpha: 0, y: 18 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.06,
                    ease: "power3.out",
                    clearProps: "transform",
                    scrollTrigger: {
                        trigger: certSection,
                        start: "top 82%",
                        once: true
                    }
                }
            );

            // Animated stat counters
            certSection.querySelectorAll(".cert-stat-num[data-count]").forEach((el) => {
                const target = Number(el.getAttribute("data-count")) || 0;
                const counter = { val: 0 };
                ScrollTrigger.create({
                    trigger: el,
                    start: "top 88%",
                    once: true,
                    onEnter: () => {
                        gsap.to(counter, {
                            val: target,
                            duration: 0.9,
                            ease: "power2.out",
                            onUpdate: () => {
                                el.textContent = String(Math.round(counter.val));
                            }
                        });
                    }
                });
            });

            // Staggered credential card reveal
            const certCards = certSection.querySelectorAll(".cert-card");
            if (certCards.length) {
                gsap.fromTo(
                    certCards,
                    { autoAlpha: 0, y: 26, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.58,
                        stagger: { amount: 0.45, from: "start" },
                        ease: "power3.out",
                        clearProps: "transform,opacity,visibility",
                        scrollTrigger: {
                            trigger: "#certGrid",
                            start: "top 85%",
                            once: true
                        }
                    }
                );
            }
        }

        gsap.from("#skills .skill-chip", {
            scrollTrigger: {
                trigger: "#skills",
                start: "top 78%",
                once: true
            },
            y: 12,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.05
        });
    }
}

const skillsShowcase = document.getElementById("skillsShowcase");
if (skillsShowcase) {
    const updateSpotlight = (event) => {
        const rect = skillsShowcase.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        skillsShowcase.style.setProperty("--spotlight-x", `${x}px`);
        skillsShowcase.style.setProperty("--spotlight-y", `${y}px`);
    };

    skillsShowcase.addEventListener("mousemove", updateSpotlight);
}

// Certificates interactive filters, sliding indicator, spotlight & subtle 3D tilt
(function initCertificates() {
    const filtersWrap = document.getElementById("certFilters");
    const indicator = document.getElementById("certFilterIndicator");
    const grid = document.getElementById("certGrid");
    if (!filtersWrap || !grid) {
        return;
    }

    const filterBtns = [...filtersWrap.querySelectorAll(".cert-filter-btn")];
    const cards = [...grid.querySelectorAll(".cert-card")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    function moveIndicator(activeBtn) {
        if (!indicator || !activeBtn) {
            return;
        }
        indicator.style.width = `${activeBtn.offsetWidth}px`;
        indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    }

    const initialActive = filtersWrap.querySelector(".cert-filter-btn.active") || filterBtns[0];
    requestAnimationFrame(() => moveIndicator(initialActive));
    window.addEventListener("load", () => {
        const current = filtersWrap.querySelector(".cert-filter-btn.active") || filterBtns[0];
        moveIndicator(current);
    });
    window.addEventListener("resize", () => {
        const current = filtersWrap.querySelector(".cert-filter-btn.active") || filterBtns[0];
        moveIndicator(current);
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter") || "all";

            filterBtns.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-selected", String(isActive));
            });
            moveIndicator(btn);

            const toShow = [];
            cards.forEach((card) => {
                const match = filter === "all" || card.getAttribute("data-category") === filter;
                card.classList.toggle("is-hidden", !match);
                if (match) {
                    toShow.push(card);
                }
            });

            if (window.gsap && !reducedMotion && toShow.length) {
                gsap.fromTo(
                    toShow,
                    { autoAlpha: 0, y: 18, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.42,
                        stagger: 0.04,
                        ease: "power2.out",
                        overwrite: "auto",
                        clearProps: "transform,opacity,visibility"
                    }
                );
            }
        });
    });

    if (finePointer && !reducedMotion) {
        const maxTilt = 4.5;
        cards.forEach((card) => {
            card.addEventListener("mouseenter", () => {
                card.classList.add("is-tilting");
            });

            card.addEventListener("mousemove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                const px = x / rect.width;
                const py = y / rect.height;

                card.style.setProperty("--mx", `${x}px`);
                card.style.setProperty("--my", `${y}px`);

                const rotY = (px - 0.5) * maxTilt * 2;
                const rotX = (0.5 - py) * maxTilt * 2;
                card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px)`;
            });

            card.addEventListener("mouseleave", () => {
                card.classList.remove("is-tilting");
                card.style.transform = "";
            });
        });
    }
})();

// Custom cursor glow trace
window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
});

// Contact form processing
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
        formMessage.style.color = "var(--text)";
        formMessage.textContent = "Please fill out all fields before submitting.";
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formMessage.style.color = "var(--text)";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    formMessage.style.color = "var(--brand)";
    formMessage.textContent = "Message received. Thank you, I will get back to you soon.";
    form.reset();
});
