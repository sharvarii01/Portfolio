
const html = document.documentElement;
const body = document.body;
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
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

// Force light mode only
html.setAttribute("data-theme", "light");
localStorage.removeItem("theme");

// Animated interactive particle constellation background (light mode)
(function initBgParticles() {
    const canvas = document.getElementById("bgParticles");
    if (!canvas) {
        return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    const mouse = { x: null, y: null, radius: 185 };

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = Math.min(95, Math.max(38, Math.floor((width * height) / 13500)));
        particles = Array.from({ length: targetCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.72,
            vy: (Math.random() - 0.5) * 0.72,
            r: Math.random() * 2.2 + 1.8,
            alpha: Math.random() * 0.26 + 0.36
        }));
    }

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);
        const linkDist = width < 640 ? 115 : 165;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            if (!reducedMotion) {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < -10) p.x = width + 10;
                if (p.x > width + 10) p.x = -10;
                if (p.y < -10) p.y = height + 10;
                if (p.y > height + 10) p.y = -10;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 0 && dist < mouse.radius) {
                        const pull = ((mouse.radius - dist) / mouse.radius) * 0.022;
                        p.x -= dx * pull;
                        p.y -= dy * pull;
                    }
                }
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(15, 23, 42, ${p.alpha})`;
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.hypot(dx, dy);
                if (dist < linkDist) {
                    const opacity = (1 - dist / linkDist) * 0.34;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(30, 41, 59, ${opacity})`;
                    ctx.lineWidth = 1.15;
                    ctx.stroke();
                }
            }

            if (mouse.x !== null && mouse.y !== null) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    const opacity = (1 - dist / mouse.radius) * 0.55;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(15, 23, 42, ${opacity})`;
                    ctx.lineWidth = 1.35;
                    ctx.stroke();
                }
            }
        }

        if (!reducedMotion) {
            requestAnimationFrame(drawFrame);
        }
    }

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });
    window.addEventListener("resize", resize, { passive: true });

    resize();
    drawFrame();
})();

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

// Minimal silk-curtain intro loader + calm coordinated hero reveal
const introLoader = document.getElementById("introLoader");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function playHeroReveal() {
    if (!window.gsap || prefersReducedMotion) {
        return;
    }

    gsap.fromTo(
        ".hero-copy > *",
        { y: 22, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "transform,opacity"
        }
    );

    gsap.fromTo(
        ".hero-panel",
        { y: 24, opacity: 0, scale: 0.96 },
        {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.95,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity"
        }
    );

    gsap.fromTo(
        ".hero-image",
        { scale: 1.06 },
        {
            scale: 1,
            duration: 1.15,
            delay: 0.12,
            ease: "power2.out",
            clearProps: "transform"
        }
    );
}

if (introLoader && !prefersReducedMotion) {
    body.classList.add("intro-active");
    if (window.gsap) {
        gsap.set(".hero-copy > *, .hero-panel", { opacity: 0 });
    }

    setTimeout(() => {
        introLoader.classList.add("is-done");
        body.classList.remove("intro-active");
        playHeroReveal();
    }, 2650);

    setTimeout(() => {
        introLoader.classList.add("is-removed");
    }, 3750);
} else {
    if (introLoader) {
        introLoader.classList.add("is-removed");
    }
    playHeroReveal();
}

// GSAP scroll animations
if (window.gsap) {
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

    // Read more / Show less toggle on each card description
    cards.forEach((card) => {
        const readBtn = card.querySelector(".cert-read-more");
        const desc = card.querySelector(".cert-desc");
        if (readBtn && desc) {
            readBtn.addEventListener("click", () => {
                const expanded = !desc.classList.toggle("is-clamped");
                readBtn.setAttribute("aria-expanded", String(expanded));
                readBtn.textContent = expanded ? "Show less" : "Read more";
            });
        }
    });

    // Full-size Certificate Preview Modal (View button or clicking thumbnail)
    const modal = document.getElementById("certModal");
    if (modal) {
        const modalImg = document.getElementById("certModalImg");
        const modalTitle = document.getElementById("certModalTitle");
        const modalIssuer = document.getElementById("certModalIssuer");
        const modalDate = document.getElementById("certModalDate");
        const modalIdWrap = document.getElementById("certModalIdWrap");
        const modalId = document.getElementById("certModalId");
        const modalPdf = document.getElementById("certModalPdf");
        const modalVerify = document.getElementById("certModalVerify");
        const closeEls = modal.querySelectorAll("[data-cert-close]");
        let lastFocus = null;

        function openCertModal(card) {
            lastFocus = document.activeElement;
            const title = card.getAttribute("data-title") || "";
            const issuer = card.getAttribute("data-issuer") || "";
            const date = card.getAttribute("data-date") || "";
            const id = card.getAttribute("data-id") || "";
            const img = card.getAttribute("data-img") || "";
            const verify = card.getAttribute("data-verify") || "";
            const pdf = card.getAttribute("data-pdf") || "";

            modalImg.src = img;
            modalImg.alt = `${title} certificate preview`;
            modalTitle.textContent = title;
            modalIssuer.textContent = issuer;
            modalDate.textContent = date;

            if (id) {
                modalId.textContent = id;
                modalIdWrap.hidden = false;
            } else {
                modalIdWrap.hidden = true;
            }

            if (pdf) {
                modalPdf.href = pdf;
                modalPdf.hidden = false;
            } else {
                modalPdf.hidden = true;
            }

            if (verify && verify !== pdf) {
                modalVerify.href = verify;
                modalVerify.hidden = false;
                modalVerify.querySelector("span").textContent = "Verify Credential";
            } else if (pdf) {
                modalVerify.hidden = true;
            } else {
                modalVerify.href = verify || "#";
                modalVerify.hidden = !verify;
            }

            modal.hidden = false;
            document.body.classList.add("cert-modal-open");
            const closeBtn = modal.querySelector(".cert-modal-close");
            if (closeBtn) {
                closeBtn.focus();
            }
        }

        function closeCertModal() {
            modal.hidden = true;
            document.body.classList.remove("cert-modal-open");
            modalImg.src = "";
            if (lastFocus && typeof lastFocus.focus === "function") {
                lastFocus.focus();
            }
        }

        cards.forEach((card) => {
            const previewBtn = card.querySelector(".cert-preview");
            const viewBtn = card.querySelector("[data-cert-view]");
            if (previewBtn) {
                previewBtn.addEventListener("click", () => openCertModal(card));
            }
            if (viewBtn) {
                viewBtn.addEventListener("click", () => openCertModal(card));
            }
        });

        closeEls.forEach((el) => el.addEventListener("click", closeCertModal));
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !modal.hidden) {
                closeCertModal();
            }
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
