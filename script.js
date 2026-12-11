document.addEventListener("DOMContentLoaded", () => {
    /* 1. AMBIENT CURSOR GLOW */
    const cursorGlow = document.getElementById("cursorGlow");
    window.addEventListener("mousemove", (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    /* 2. SCROLL PROGRESS BAR */
    const scrollProgress = document.getElementById("scrollProgress");
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const height = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;
    });

    /* 3. TERMINAL TYPING EFFECT */
    const phrases = [
        "Full-Stack Web Developer (PHP, Laravel & JavaScript)",
        "Simulation Game Designer & Sound Designer",
        "UI/UX Designer & Technical Writer"
    ];
    const typedText = document.getElementById("typedText");
    let pIdx = 0, cIdx = 0, deleting = false;

    function typeWriter() {
        const current = phrases[pIdx];
        if (!deleting) {
            typedText.textContent = current.slice(0, ++cIdx);
            if (cIdx === current.length) {
                deleting = true;
                setTimeout(typeWriter, 1900);
                return;
            }
        } else {
            typedText.textContent = current.slice(0, --cIdx);
            if (cIdx === 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
            }
        }
        setTimeout(typeWriter, deleting ? 38 : 75);
    }
    typeWriter();

    /* 4. MAGNETIC BUTTONS */
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
            btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "translate(0, 0)";
        });
    });

    /* 5. 3D HERO PROFILE CARD TILT */
    const profileCard = document.getElementById("profileCard");
    if (profileCard) {
        profileCard.addEventListener("mousemove", (e) => {
            const rect = profileCard.getBoundingClientRect();
            const rotX = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
            const rotY = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
            profileCard.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        });
        profileCard.addEventListener("mouseleave", () => {
            profileCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
        });
    }

    /* 6. HOVER / CLICK TO REVEAL PROJECT CARDS */
    const projectItems = document.querySelectorAll(".project-item");
    const unosVideo = document.getElementById("unosVideo");
    const unosPlayBtn = document.getElementById("unosPlayBtn");

    projectItems.forEach((item) => {
        const header = item.querySelector(".project-header-bar");
        header.addEventListener("click", () => {
            const isOpen = item.classList.contains("is-open");
            projectItems.forEach((el) => el.classList.remove("is-open"));
            if (!isOpen) item.classList.add("is-open");
        });

        item.addEventListener("mouseleave", () => {
            // Pause UNOS trailer smoothly if user moves cursor away while not manually pinned open
            if (unosVideo && !unosVideo.paused && !item.classList.contains("is-open")) {
                unosVideo.pause();
            }
        });
    });

    if (unosVideo && unosPlayBtn) {
        unosPlayBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            // Pin UNOS card open while watching video
            const unosItem = unosVideo.closest(".project-item");
            if (unosItem) unosItem.classList.add("is-open");

            unosVideo.controls = true;
            unosVideo.play().then(() => {
                unosPlayBtn.style.display = "none";
            }).catch(() => {
                unosPlayBtn.textContent = "Open via Live Server";
            });
        });
    }

    /* 7. SYNCED FILTERING (Top Hero Filter + Section Filter) */
    const heroFilterBtns = document.querySelectorAll(".hero-filter-btn");
    const sectionFilterBtns = document.querySelectorAll(".filter-btn");
    const projectsSection = document.getElementById("projects");

    function applyFilter(filter, shouldScroll = false) {
        heroFilterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
        sectionFilterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));

        projectItems.forEach((item) => {
            item.classList.toggle("hide", filter !== "all" && item.dataset.category !== filter);
        });

        if (shouldScroll && projectsSection) {
            projectsSection.scrollIntoView({ behavior: "smooth" });
        }
    }

    heroFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => applyFilter(btn.dataset.filter, true));
    });

    sectionFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => applyFilter(btn.dataset.filter, false));
    });

    /* 8. STAGGERED SCROLL REVEAL */
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add("active"), idx * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    reveals.forEach((el) => observer.observe(el));

    /* 9. COPY EMAIL BUTTONS */
    ["copyEmailBtn", "copyEmailBtnFooter"].forEach((id) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener("click", () => {
            navigator.clipboard.writeText(btn.dataset.email).then(() => {
                const prev = btn.textContent;
                btn.textContent = "Copied!";
                setTimeout(() => (btn.textContent = prev), 2000);
            });
        });
    });

    /* 10. INTERACTIVE PARTICLE CONSTELLATION */
    const canvas = document.getElementById("particleCanvas");
    const ctx = canvas.getContext("2d");
    let particles = [];
    const mouse = { x: null, y: null };

    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    class Node {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.55;
            this.vy = (Math.random() - 0.5) * 0.55;
            this.r = Math.random() * 1.8 + 1;
        }
        step() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
            ctx.fill();
        }
    }

    const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) particles.push(new Node());

    function renderParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].step();
            particles[i].draw();
            for (let j = i + 1; j < particles.length; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 125) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(56, 189, 248, ${0.14 * (1 - dist / 125)})`;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
            if (mouse.x !== null && mouse.y !== null) {
                const mDist = Math.hypot(particles[i].x - mouse.x, particles[i].y - mouse.y);
                if (mDist < 140) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(129, 140, 248, ${0.35 * (1 - mDist / 140)})`;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(renderParticles);
    }
    renderParticles();
});