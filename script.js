// ================= 1. ANIMASI PRELOADER PERCENTAGE =================
window.addEventListener("DOMContentLoaded", () => {
    let percent = 0;
    const percentText = document.getElementById("loaderPercent");
    const progressFill = document.getElementById("progressFill");
    const preloader = document.getElementById("preloader");
    const heroSection = document.querySelector(".hero-magazine");

    const timer = setInterval(() => {
        percent += 2;

        if (percentText) percentText.textContent = percent + "%";
        if (progressFill) progressFill.style.width = percent + "%";

        if (percent >= 100) {
            clearInterval(timer);

            setTimeout(() => {
                if (preloader) {
                    preloader.classList.add("preloader-hidden");
                }
                if (heroSection) {
                    heroSection.classList.add("hero-active");
                }
            }, 300);
        }
    }, 70);
});

// ================= 2. LOGIKA HAMBURGER MENU HP =================
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

// ================= 3. HIGHLIGHT MENU NAVBAR OTOMATIS SAAT SCROLL =================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}` || a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});

// ================= 4. LOGIKA SCROLL REVEAL ANIMATION =================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }
    });
}, {
    threshold: 0.15
});

document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach(el => revealObserver.observe(el));
});

// ================= 5. EFEK 3D TILT & FLIP ID CARD =================
const idCard = document.getElementById("idCard");

if (idCard) {
    document.addEventListener("mousemove", (e) => {
        // Jangan jalankan efek tilt jika kartu sedang di-flip ke belakang
        if (idCard.classList.contains('flipped')) return;

        const xAxis = (window.innerWidth / 2 - e.clientX) / 40;
        const yAxis = (window.innerHeight / 2 - e.clientY) / 40;
        
        idCard.style.transform = `rotateY(${-xAxis}deg) rotateX(${yAxis}deg)`;
    });

    document.addEventListener("mouseleave", () => {
        if (!idCard.classList.contains('flipped')) {
            idCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
            idCard.style.transition = "transform 0.5s ease";
        }
    });

    idCard.addEventListener('click', () => {
        idCard.classList.toggle('flipped');
        if (!idCard.classList.contains('flipped')) {
            idCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
        }
    });
}

// ================= 6. LOGIKA SLIDESHOW KARYA (CAROUSEL) =================
function moveSlide(buttonElement, direction) {
    const carousel = buttonElement.closest('[data-carousel]');
    if (!carousel) return;

    const slides = carousel.querySelectorAll('.carousel-slides img');
    const currentIndexElem = carousel.querySelector('.current-index');
    let activeIndex = 0;

    slides.forEach((slide, index) => {
        if (slide.classList.contains('active-slide')) {
            activeIndex = index;
            slide.classList.remove('active-slide');
        }
    });

    let newIndex = activeIndex + direction;

    if (newIndex < 0) {
        newIndex = slides.length - 1;
    } else if (newIndex >= slides.length) {
        newIndex = 0;
    }

    slides[newIndex].classList.add('active-slide');
    if (currentIndexElem) {
        currentIndexElem.textContent = newIndex + 1;
    }
}

// ================= 7. LOGIKA INTERAKTIF PLAYLIST AUDIO =================
function playSong(audioId, cardElement) {
    document.querySelectorAll('audio').forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
    document.querySelectorAll('.music-card').forEach(card => {
        card.classList.remove('playing');
    });

    const currentAudio = document.getElementById(audioId);
    if (currentAudio) {
        currentAudio.play().then(() => {
            cardElement.classList.add('playing');
        }).catch(err => {
            console.log("Autoplay diblokir oleh browser sampai ada interaksi user:", err);
        });
    }
}

function pauseSong(audioId, cardElement) {
    const currentAudio = document.getElementById(audioId);
    if (currentAudio) {
        currentAudio.pause();
        cardElement.classList.remove('playing');
    }
}

// ================= 8. LOGIKA VALIDASI FORM & ALERT JS =================
function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const subject = document.getElementById('msgSubject').value;
    const message = document.getElementById('userMessage').value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        alert("⚠️ Mohon isi semua kolom formulir sebelum mengirim pesan!");
        return false;
    }

    alert(`✨ Terima kasih, ${name}!\n\nPesan kamu mengenai "${subject}" telah berhasil terkirim. Saya akan segera membalasnya via email (${email}).`);

    document.getElementById('contactForm').reset();
}

// ================= 9. LOGIKA TOMBOL BACK TO TOP =================
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ================= 10. ANIMASI PARTIKEL BACKGROUND =================
const canvas = document.getElementById('particleCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedY = Math.random() * 0.5 + 0.1;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.y -= this.speedY;
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 15000);
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
}

// ================= LOGIKA GARIS PROGRESS SCROLL =================
const progressBar = document.createElement('div');
progressBar.id = 'scrollProgress';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

// ================= LOGIKA PARALLAX SCROLL BIG NAME =================
const bigName = document.querySelector('.big-name');

// ================= MAGNETIC NAV BUTTONS =================
document.querySelectorAll('.nav-links a, .social-btn, .back-to-top').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        btn.style.transition = 'transform 0.1s ease-out';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
        btn.style.transition = 'transform 0.4s ease';
    });
});

// ================= LIGHTBOX POPUP LOGIC =================
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const captionText = document.getElementById('modalCaption');
const closeBtn = document.getElementsByClassName('modal-close')[0];

document.querySelectorAll('.project-card img, .project-card video').forEach(media => {
    media.style.cursor = 'pointer';
    media.addEventListener('click', function() {
        modal.style.display = 'block';
        if (this.tagName.toLowerCase() === 'img') {
            modalImg.src = this.src;
        } else if (this.tagName.toLowerCase() === 'video') {
            modalImg.src = this.poster || ''; 
        }
        const cardTitle = this.closest('.project-card')?.querySelector('h3')?.innerText || 'Preview Karya';
        captionText.innerText = cardTitle;
    });
});

if (closeBtn) {
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };
}

window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};
