const projects = [
  {
    title: "Landslide Susceptibility & Ground Deformation Assessment – Tehsil Havelian (FYP)",
    category: "Disaster Management",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    images: [
        "images/Landslide_Suspectibility/studyarea.png",
    "images/Landslide_Suspectibility/figure3.jpeg",
    "images/Landslide_Suspectibility/figure4.jpeg",
    "images/Landslide_Suspectibility/figure5.jpeg",
    "images/Landslide_Suspectibility/figure6.jpeg",

    ],
    desc: "Conducted integrated landslide susceptibility assessment for Tehsil Havelian, District Abbottabad using GIS-based Analytical Hierarchy Process (AHP) with 13 conditioning factors including slope, rainfall, lithology, NDVI, and fault proximity. Analyzed LiCSAR Sentinel-1 InSAR time-series data (2015–2024) detecting mean Line-of-Sight displacement of −16.7 mm/year. Classified study area into Low (45%), Moderate (38%), and High (17%) risk zones.",
    tags: ["ArcGIS Pro", "InSAR", "Sentinel-1", "AHP", "GIS", "Remote Sensing", "LiCSAR"],
  },
  {
    title: "Groundwater Potential Zone Detection – Potohar Region",
    category: "GIS & Remote Sensing",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80",
    ],
    desc: "Mapped groundwater potential zones using GIS and Remote Sensing techniques. Analyzed and integrated thematic layers including geology, slope, drainage density, and land use/land cover. Produced groundwater potential maps through spatial overlay and multi-criteria analysis to support water resource planning.",
    tags: ["ArcGIS", "QGIS", "Remote Sensing", "Multi-Criteria Analysis", "Spatial Overlay"],
  },
  {
    title: "Habitat Suitability Analysis – MaxEnt Model",
    category: "GIS & Remote Sensing",
    img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    images: [
       "images/Habitat_Suspectibility/AOO BLACK FRANCOLIN.jpeg",
        "images/Habitat_Suspectibility/AOO GRAY FRANCOLIN.jpeg",
        "images/Habitat_Suspectibility/BLACK FRANCOLIN.jpeg",
        "images/Habitat_Suspectibility/EOO BLACK FRANCOLIN.jpeg",
        "images/Habitat_Suspectibility/EOO GRAY FRANCOLIN.jpeg",
        "images/Habitat_Suspectibility/INDIAN PEAFOWL AND CHUKAR AOO.jpeg",
        "images/Habitat_Suspectibility/INDIAN PEAFOWL AND CHUKAR EOO.jpeg",
        "images/Habitat_Suspectibility/INDIAN PEAFOWL AND CHUKAR.jpeg",
        "images/Habitat_Suspectibility/SALT RANGE ELEVATION.jpeg",
        "images/Habitat_Suspectibility/salt range LULC.jpeg",
        "images/Habitat_Suspectibility/SPECIES OCCURRENCE.jpeg",
    ],
    desc: "Performed habitat suitability analysis using Remote Sensing data and the MaxEnt species distribution model. Processed and integrated environmental variables including land use/land cover, elevation, and climatic factors. Produced habitat suitability maps identifying high, moderate, and low suitability zones for conservation planning.",
    tags: ["MaxEnt", "Remote Sensing", "ENVI", "Environmental Modeling", "Conservation GIS"],
  },
  {
    title: "Spatial Data Infrastructure (SDI) Design – Smart City Islamabad",
    category: "Urban & Environment",
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
      "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=800&q=80",
    ],
    desc: "Designed a Spatial Data Infrastructure (SDI) framework to support smart city planning and management for Islamabad. Integrated geospatial datasets, metadata standards, and data-sharing mechanisms within a GIS environment to enhance urban planning and decision-making.",
    tags: ["SDI", "ArcGIS", "Urban Planning", "Metadata Standards", "Smart City"],
  },
  {
    title: "RTK Survey – Arid Agriculture University",
    category: "GIS & Remote Sensing",
    img: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&q=80",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
    ],
    desc: "Conducted high-precision topographic and spatial survey using RTK GNSS equipment. Collected and processed geospatial data for mapping, boundary delineation, and land use analysis. Generated accurate survey maps and GIS-compatible datasets to support planning and infrastructure development.",
    tags: ["RTK GNSS", "Topographic Survey", "ArcGIS", "DEM Analysis", "Boundary Mapping"],
  },
  {
    title: "Flood Risk Assessment – Hunza, Gilgit Baltistan",
    category: "Hydrology",
    img: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80",
      "https://images.unsplash.com/photo-1504198458649-3128b932f49e?w=800&q=80",
    ],
    desc: "Conducted flood risk assessment using GIS, Remote Sensing, and hydrological data. Analyzed terrain, drainage networks, rainfall, and land use/land cover to identify flood-prone areas. Produced flood risk maps to support disaster management, mitigation planning, and decision-making.",
    tags: ["GIS", "Remote Sensing", "Hydrology", "Flood Mapping", "DEM Analysis"],
  },
  {
    title: "Drought Susceptibility Analysis – Cholistan Desert",
    category: "GIS & Remote Sensing",
    img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80",
    images: [
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458971/11.jpg_rz0n1k.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458971/12.jpg_ibhnc4.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458971/13.jpg_emidw8.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458970/14.jpg_cxzwfg.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458968/15.jpg_zeawe4.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458969/16.jpg_wjqter.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458967/17.jpg_wjahb6.jpg",
    //   "https://res.cloudinary.com/dfzsszjie/image/upload/v1781458969/18.jpg_v9olqe.jpg",



        "images/Drought/11.jpg.jpeg",
        "images/Drought/12.jpg.jpeg",
        "images/Drought/13.jpg.jpeg",
        "images/Drought/14.jpg.jpeg",
        "images/Drought/15.jpg.jpeg",
        "images/Drought/16.jpg.jpeg",
        "images/Drought/17.jpg.jpeg",
        "images/Drought/18.jpg.jpeg",
    ],
    desc: "Assessed drought-prone areas using Remote Sensing indices such as NDVI, NDWI, and LST. Integrated climatic, topographic, and land cover data for GIS-based drought susceptibility mapping. Produced thematic maps identifying high, moderate, and low drought risk zones to support agricultural planning.",
    tags: ["NDVI", "NDWI", "LST", "Google Earth Engine", "Drought Mapping", "QGIS"],
  },
  {
    title: "Hydrological Modeling Using DEMs – Potohar Region",
    category: "Hydrology",
    img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    ],
    desc: "Performed hydrological modeling using DEMs to analyze slope, flow direction, and drainage patterns. Integrated rainfall and land use/land cover data to simulate surface runoff and catchment areas. Produced watershed and flow accumulation maps to support water resource planning and flood mitigation.",
    tags: ["DEM Analysis", "ArcGIS", "Hydrology", "Watershed Modeling", "Flow Accumulation"],
  },
  {
    title: "Emergency Response & Route Optimization – Islamabad",
    category: "Urban & Environment",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
      "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=800&q=80",
    ],
    desc: "Analyzed accessibility of health facilities and optimized emergency response routes using GIS techniques. Integrated road networks, traffic data, and spatial analysis to identify fastest response paths. Produced route optimization maps to support efficient emergency planning and disaster management.",
    tags: ["Network Analysis", "ArcGIS", "Routing", "Spatial Analysis", "Emergency GIS"],
  },
  {
    title: "Climate Modeling – Rawalpindi & Islamabad",
    category: "Urban & Environment",
    img: "https://images.unsplash.com/photo-1504608524841-42584120d670?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1504608524841-42584120d670?w=800&q=80",
      "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=800&q=80",
    ],
    desc: "Analyzed climate variables such as temperature and rainfall using Excel and Remote Sensing data. Modeled spatial and temporal climate trends for the Rawalpindi–Islamabad region. Generated maps and analytical reports to support environmental monitoring and planning.",
    tags: ["Remote Sensing", "Climate Analysis", "Excel", "QGIS", "Temporal Modeling"],
  },
];

// ── Slider state ──────────────────────────────────────────
let sliderIndex = 0;
let sliderImages = [];

function buildSlider(images) {
  sliderImages = images;
  sliderIndex = 0;
  renderSlide();
}

function renderSlide() {
  const img     = document.getElementById("modalSliderImg");
  const counter = document.getElementById("sliderCounter");
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  const dots    = document.getElementById("sliderDots");
  const total   = sliderImages.length;

  img.src = sliderImages[sliderIndex];

  // counter  e.g. "2 / 3"
  counter.textContent = `${sliderIndex + 1} / ${total}`;

  // hide arrows when only 1 image
  prevBtn.style.display = total > 1 ? "flex" : "none";
  nextBtn.style.display = total > 1 ? "flex" : "none";
  dots.style.display    = total > 1 ? "flex" : "none";

  // dots
  dots.innerHTML = sliderImages
    .map((_, i) => `<span class="slider-dot ${i === sliderIndex ? "active" : ""}" onclick="goToSlide(${i})"></span>`)
    .join("");
}

function goToSlide(i) {
  sliderIndex = i;
  renderSlide();
}

function sliderPrev() {
  sliderIndex = (sliderIndex - 1 + sliderImages.length) % sliderImages.length;
  renderSlide();
}

function sliderNext() {
  sliderIndex = (sliderIndex + 1) % sliderImages.length;
  renderSlide();
}

// ── Typewriter ────────────────────────────────────────────
const ROLES = [
  "GIS Specialist",
  "Remote Sensing Analyst",
  "RTK GNSS Surveyor",
  "Spatial Data Expert",
  "Hydrological Modeler",
  "BS GIS @ PMAS-AAUR",
];
const NAME_STR = "Mirza Umer Baig";
const SPD_TYPE = 70, SPD_DEL = 40, PAUSE_END = 1800, PAUSE_NEXT = 350;
const nameEl    = document.getElementById("heroName");
const titleSpan = document.getElementById("heroTitleText");
let state = { phase: "name", charIdx: 0, roleIdx: 0, deleting: false };

function tick() {
  if (state.phase === "name") {
    nameEl.textContent = NAME_STR.slice(0, state.charIdx);
    state.charIdx++;
    if (state.charIdx > NAME_STR.length) {
      state.phase = "role"; state.charIdx = 0;
      setTimeout(tick, 400); return;
    }
    setTimeout(tick, SPD_TYPE);
  } else {
    const phrase = ROLES[state.roleIdx];
    if (!state.deleting) {
      titleSpan.textContent = phrase.slice(0, state.charIdx + 1);
      state.charIdx++;
      if (state.charIdx === phrase.length) { state.deleting = true; setTimeout(tick, PAUSE_END); }
      else setTimeout(tick, SPD_TYPE);
    } else {
      titleSpan.textContent = phrase.slice(0, state.charIdx - 1);
      state.charIdx--;
      if (state.charIdx === 0) {
        state.deleting = false;
        state.roleIdx = (state.roleIdx + 1) % ROLES.length;
        setTimeout(tick, PAUSE_NEXT);
      } else setTimeout(tick, SPD_DEL);
    }
  }
}
window.addEventListener("load", () => setTimeout(tick, 900));

// ── Portfolio render ──────────────────────────────────────
function renderPortfolio(filter = "all") {
  const grid = document.getElementById("portfolioGrid");
  const filtered = filter === "all" ? projects : projects.filter(p => p.category === filter);
  grid.innerHTML = filtered.map((p, i) => {
    const idx = projects.indexOf(p);
    return `<div class="portfolio-item" data-index="${idx}" style="transition-delay:${i * 0.08}s">
      <div class="portfolio-img-wrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy"/>
        <div class="portfolio-overlay">
          <div class="ovl-wrap">
            <button class="overlay-btn" onclick="openModal(${idx})" aria-label="View Details"><i class="fas fa-expand-alt"></i></button>
            <span class="ovl-tip">View Details</span>
          </div>
        </div>
      </div>
      <div class="portfolio-meta"><h4>${p.title}</h4><span>${p.category}</span></div>
    </div>`;
  }).join("");
  grid.classList.remove("visible");
  requestAnimationFrame(() => grid.classList.add("visible"));
}

// ── Modal ─────────────────────────────────────────────────
function openModal(idx) {
  const p = projects[idx];
  document.getElementById("modalTitle").textContent    = p.title;
  document.getElementById("modalCategory").textContent = p.category;
  document.getElementById("modalDesc").textContent     = p.desc;
  document.getElementById("modalTags").innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join("");

  buildSlider(p.images && p.images.length ? p.images : [p.img]);

  document.getElementById("modalBackdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", e => {
  if (e.target === document.getElementById("modalBackdrop")) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft")  sliderPrev();
  if (e.key === "ArrowRight") sliderNext();
});

// ── Filters ───────────────────────────────────────────────
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderPortfolio(btn.dataset.filter);
    setTimeout(observeElements, 50);
  });
});

// ── Scroll / reveal ───────────────────────────────────────
function observeElements() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal,.reveal-left,.reveal-right,.stagger").forEach(el => {
    if (!el.classList.contains("visible")) obs.observe(el);
  });
}

const sections = document.querySelectorAll("section[id]");
const navAs    = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let cur = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
  navAs.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("back-top").classList.toggle("visible", window.scrollY > 400);
});

// ── Hamburger ─────────────────────────────────────────────
const ham       = document.getElementById("hamburger");
const navLinksEl = document.getElementById("navLinks");
ham.addEventListener("click", () => { ham.classList.toggle("open"); navLinksEl.classList.toggle("open"); });
navLinksEl.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => { ham.classList.remove("open"); navLinksEl.classList.remove("open"); });
});

// ── Counter ───────────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let n = 0;
  const t = setInterval(() => {
    n = Math.min(n + Math.ceil(target / 40), target);
    el.textContent = n + "+";
    if (n >= target) clearInterval(t);
  }, 35);
}
new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.querySelectorAll(".stat-num[data-target]").forEach(animateCounter);
  });
}, { threshold: 0.5 }).observe(document.querySelector(".hero-stats"));

// ── Contact form ──────────────────────────────────────────
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById("sendBtn");
  btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
  btn.style.background = "#27ae60"; btn.style.borderColor = "#27ae60";
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = ""; btn.style.borderColor = "";
    e.target.reset();
  }, 3000);
}

document.getElementById("back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

renderPortfolio();
observeElements();
setTimeout(observeElements, 400);