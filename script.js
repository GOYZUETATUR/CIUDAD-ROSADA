const CONFIG = {
  empresa: "GH TOUR",
  slogan: "Experiencias auténticas en la Ciudad Rosada de Lampa",
  whatsapp: "51930354529",
  correo: "goyzuetaherrera@gmail.com",
  facebook: "#",
  instagram: "#",
  youtube: "#"
};

const IMAGENES = {
  hero: "imagenes1/templocaballo.jfif",
  templo: "imagenes1/templo perpectiva.jfif",
  catacumbas: "imagenes1/catacumbas2.webp",
  calicanto: "imagenes1/puente.jpg",
  plaza: "imagenes1/municipio.jfif",
  chin: "imagenes1/chinchillas.jfif",
  carcel: "imagenes1/carcel.jfif",
  chairo: "imagenes1/chairo.jfif",
  cancacho: "imagenes1/chicharron.jfif",
  huatia: "imagenes1/uhatia.jfif",
  trucha: "imagenes1/trucha.jfif",
  pesque: "imagenes1/pesque.jfif",
  cordero: "imagenes1/cordero.jfif",
  sikuris: "imagenes1/sicuiris.jfif",
  morenada: "imagenes1/morenada.jfif",
  diablada: "imagenes1/diablada.jfif",
  kajelo: "imagenes1/kagelo.jfif",
  tradicionales: "imagenes1/tors2.jfif",
  festividades: "imagenes1/wapululo.jfif",
  turis: "imagenes1/guia 1.jfif",
  turis2: "imagenes1/guia 2.jfif",
  turis3: "imagenes1/guia 3.jfif",
  experiencia1: "imagenes1/lmp panoramica.jfif",
  experiencia2: "imagenes1/tejados.jfif",
  experiencia3: "imagenes1/toros.jfif",
  experiencia4: "imagenes1/bolognesi.jfif",
  experiencia5: "imagenes1/carnaval.jfif",
  experiencia6: "imagenes1/artesania.jfif"
};

const data = {
  maravillas: [
    { img: IMAGENES.hero, titulo: "Templo Santiago Apóstol", texto: "Ícono espiritual y arquitectónico de Lampa." },
    { img: IMAGENES.templo, titulo: "Réplica de La Piedad", texto: "Una pieza de alto valor artístico y simbólico." },
    { img: IMAGENES.catacumbas, titulo: "Catacumbas de Lampa", texto: "Un recorrido entre historia, misterio y memoria." },
    { img: IMAGENES.calicanto, titulo: "Puente Colonial de Calicanto", texto: "Herencia viva de ingeniería colonial." },
    { img: IMAGENES.plaza, titulo: "Palacio Municipal", texto: "Elegancia republicana en el corazón de la ciudad." },
    { img: IMAGENES.chin, titulo: "Criadero de Chinchillas", texto: "Encuentro con la fauna andina y la tradición local." },
    { img: IMAGENES.carcel, titulo: "Cárcel de Piedra", texto: "Una estructura singular cargada de historia." }
  ],
  food: [
    { img: IMAGENES.chairo, titulo: "Chairo" },
    { img: IMAGENES.cancacho, titulo: "Cancacho" },
    { img: IMAGENES.huatia, titulo: "Huatia" },
    { img: IMAGENES.trucha, titulo: "Trucha" },
    { img: IMAGENES.pesque, titulo: "Pesque" },
    { img: IMAGENES.cordero, titulo: "Caldo de cordero" }
  ],
  culture: [
    { img: IMAGENES.sikuris, titulo: "Sikuris" },
    { img: IMAGENES.morenada, titulo: "Morenada" },
    { img: IMAGENES.diablada, titulo: "Diablada" },
    { img: IMAGENES.kajelo, titulo: "K'ajelo" },
    { img: IMAGENES.tradicionales, titulo: "Danzas tradicionales" },
    { img: IMAGENES.festividades, titulo: "Festividades" }
  ],
  experiencias: [
    { img: IMAGENES.experiencia1, titulo: "Vista Panorámica de Lampa" },
    { img: IMAGENES.experiencia2, titulo: "Templo Santiago Apóstol" },
    { img: IMAGENES.experiencia3, titulo: "Plaza Grau" },
    { img: IMAGENES.experiencia4, titulo: "Interior del Templo" },
    { img: IMAGENES.experiencia5, titulo: "Ciudad Rosada" },
    { img: IMAGENES.experiencia6, titulo: "Catacumbas" }
  ],
  testimonials: [
    { img: IMAGENES.turis, name: "María S.", city: "Lima", text: "Lampa se siente auténtica de verdad; el guía conoce cada detalle." },
    { img: IMAGENES.turis2, name: "Carlos R.", city: "Cusco", text: "Una experiencia cultural impecable, elegante y muy humana." },
    { img: IMAGENES.turis3, name: "Ana P.", city: "Arequipa", text: "Las maravillas de Lampa superaron mis expectativas." }
  ],
  faq: [
    { q: "¿Cómo llegar a Lampa?", a: "Se accede por carretera desde Puno o Juliaca, con rutas interprovinciales y transporte privado." },
    { q: "¿Cuál es la mejor época?", a: "La temporada seca, de abril a noviembre, ofrece cielos despejados y excelente visibilidad." },
    { q: "¿Qué incluye la experiencia?", a: "Guía local, recorrido cultural, asistencia durante el tour y recomendaciones personalizadas." },
    { q: "¿Cuántos días se recomienda?", a: "Entre medio día y un día completo según tu ritmo y las experiencias elegidas." },
    { q: "¿Qué ropa llevar?", a: "Ropa abrigadora por capas, bloqueador, sombrero, agua y calzado comfortable." },
    { q: "¿Es apto para familias?", a: "Sí, la experiencia puede adaptarse a familias, parejas y grupos pequeños." }
  ],
  features: [
    "Atención personalizada",
    "Experiencias auténticas",
    "Guía local especializado",
    "Turismo responsable",
    "Seguridad",
    "Conocimiento cultural",
    "Conocimiento histórico"
  ]
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const buildCards = (id, items, type) => {
  $(id).innerHTML = items.map((item, i) =>
    type === "food" || type === "culture"
      ? `<article class="card reveal"><img loading="lazy" src="${item.img}" alt="${item.titulo} en Lampa"><div class="pad"><h3>${item.titulo}</h3></div></article>`
      : `<article class="card reveal" data-index="${i}"><img loading="lazy" src="${item.img}" alt="${item.titulo} en Lampa"><div class="pad"><h3>${item.titulo}</h3><p>${item.texto || ""}</p></div></article>`
  ).join("");
};

buildCards("#maravillas-grid", data.maravillas, "maravillas");
buildCards("#food-carousel", data.food, "food");
buildCards("#culture-carousel", data.culture, "culture");

// ✨ CORREGIDO: Ahora usa tus 6 imágenes reales de experiencias
$("#masonry-grid").innerHTML = data.experiencias.map((t, i) =>
  `<div class="masonry-item reveal"><img loading="lazy" src="${t.img}" alt="${t.titulo} en Lampa"><span>${t.titulo}</span></div>`
).join("");

$("#features").innerHTML = data.features.map(f => `<div class="feature reveal">${f}</div>`).join("");

$("#testimonial-carousel").innerHTML = data.testimonials.map(t =>
  `<article class="testimonial-card reveal"><img loading="lazy" src="${t.img}" alt="Testimonio de ${t.name}"><h3>${t.name}</h3><p><strong>${t.city}</strong> · ★★★★★</p><p>${t.text}</p></article>`
).join("");

$("#faq-list").innerHTML = data.faq.map((f) =>
  `<div class="faq-item reveal"><button aria-expanded="false">${f.q}<span>+</span></button><div class="faq-answer"><p>${f.a}</p></div></div>`
).join("");

$$(".faq-item button").forEach(btn => btn.addEventListener("click", () => {
  const item = btn.closest(".faq-item");
  item.classList.toggle("open");
  btn.setAttribute("aria-expanded", item.classList.contains("open"));
}));

const slides = $$(".hero-slide");
let current = 0;
setInterval(() => {
  slides[current].classList.remove("active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("active");
}, 4500);

window.addEventListener("scroll", () => $("#navbar").classList.toggle("scrolled", window.scrollY > 30));
$(".nav-toggle").addEventListener("click", () => $(".nav-menu").classList.toggle("open"));
$$(".nav-menu a").forEach(a => a.addEventListener("click", () => $(".nav-menu").classList.remove("open")));

$$(".card[data-index]").forEach(card => card.addEventListener("click", () => {
  const m = data.maravillas[card.dataset.index];
  $("#modal-body").innerHTML = `<img src="${m.img}" alt="${m.titulo}" style="width:100%;border-radius:18px;margin-bottom:18px"><h3>${m.titulo}</h3><p>${m.texto}</p>`;
  $("#modal").classList.add("open");
}));

$(".modal-close").addEventListener("click", () => $("#modal").classList.remove("open"));
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") $("#modal").classList.remove("open"); });

$$(".reveal").forEach(el => new IntersectionObserver(([e]) => {
  if (e.isIntersecting) el.classList.add("visible");
}, { threshold: .18 }).observe(el));

$$("[data-count]").forEach(el => {
  const target = +el.dataset.count;
  const step = target / 60;
  let n = 0;
  const t = setInterval(() => {
    n += step;
    if (n >= target) {
      n = target;
      clearInterval(t);
    }
    el.textContent = Math.round(n);
  }, 28);
});

$("#whatsapp-btn").onclick = () =>
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=Hola%20GH%20TOUR,%20quiero%20conocer%20Lampa`, "_blank");

$("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = $("#form-message");
  if (!f.checkValidity()) return f.reportValidity();
  msg.textContent = "Procesando tu solicitud...";
  setTimeout(() => {
    msg.textContent = "¡Tu aventura en la Ciudad Rosada acaba de comenzar!";
    f.reset();
  }, 1200);
});