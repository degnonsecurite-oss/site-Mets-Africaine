/* ======================================================
   VIDEO : lecture auto + son au premier clic
====================================================== */
const bgVideo = document.getElementById("bgVideo");

function enableVideoSound() {
    if (bgVideo) {
        bgVideo.muted = false;
        bgVideo.volume = 0.6;
        bgVideo.play().catch(() => {});
    }
    document.removeEventListener("click", enableVideoSound);
    document.removeEventListener("touchstart", enableVideoSound);
}

document.addEventListener("click", enableVideoSound);
document.addEventListener("touchstart", enableVideoSound);

/* ======================================================
   GALERIE : 62 IMAGES + DESCRIPTIONS UNIQUES
====================================================== */
const gallery = document.getElementById("gallery");

const imagesData = [
    { src: "1.png", description: "Exploration nocturne du ciel étoilé ✨" },
    { src: "2.png", description: "Lune brillante sur un paysage paisible 🌙" },
    { src: "3.png", description: "Les étoiles dansent dans l'univers infini ⭐" },
    { src: "4.png", description: "Voyage cosmique au milieu des galaxies 🌌" },
];

/* ====================== CREATION DES CARTES ====================== */
imagesData.forEach((img, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
        <img src="${img.src}" alt="Image ${index + 1}" loading="lazy">
        <div class="download">
            <button data-src="${img.src}">
                Télécharger
            </button>
        </div>
        <div class="desc">
            ${img.description}
        </div>
    `;
    gallery.appendChild(card);
});

/* ====================== TELECHARGEMENT + VENT DE TORNADO COSMIQUE ====================== */
const loader = document.getElementById("loader");

function createTornadoEffect() {
    const tornado = document.createElement("div");
    tornado.className = "tornado";
    tornado.style.position = "fixed";
    tornado.style.top = "50%";
    tornado.style.left = "50%";
    tornado.style.transform = "translate(-50%, -50%) rotate(0deg)";
    tornado.style.width = "250px";
    tornado.style.height = "250px";
    tornado.style.borderRadius = "50%";
    tornado.style.border = "2px solid transparent";
    tornado.style.borderTop = "4px solid white";
    tornado.style.zIndex = "9999";
    tornado.style.animation = "spinTornado 1.2s linear infinite";
    document.body.appendChild(tornado);

    setTimeout(() => {
        tornado.remove();
    }, 2200);
}

function startDownload(src) {
    loader.style.display = "flex";
    createTornadoEffect();

    setTimeout(() => {
        const link = document.createElement("a");
        link.href = src;
        link.download = src.split("/").pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        loader.style.display = "none";
    }, 2300);
}

document.addEventListener("click", (e) => {
    const btn = e.target.closest(".download button");
    if (!btn) return;

    const src = btn.getAttribute("data-src");
    if (src) startDownload(src);
});

/* ====================== PARALLAX SOURIS ====================== */
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.documentElement.style.setProperty("--parallax-x", `${x}px`);
    document.documentElement.style.setProperty("--parallax-y", `${y}px`);
});

/* ====================== ANIMATION APPARITION CARTES ====================== */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".card").forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(60px)";
    observer.observe(card);
});

/* ====================== PERFORMANCE SCROLL ====================== */
let ticking = false;
window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            ticking = false;
        });
        ticking = true;
    }
});

/* ====================== ANIMATION TOURNADO CSS ====================== */
const style = document.createElement('style');
style.innerHTML = `
@keyframes spinTornado {
    0% { transform: translate(-50%, -50%) rotate(0deg); }
    50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.2); }
    100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
}
`;
document.head.appendChild(style);