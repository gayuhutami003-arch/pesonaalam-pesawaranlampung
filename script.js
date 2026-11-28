"use strict";

/* =========================================
   PESONA — APPLICATION HELPERS
========================================= */

const $ = selector => document.querySelector(selector);

const $$ = selector => [
    ...document.querySelectorAll(selector)
];

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function readStorage(key, fallback) {
    try {
        return localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {}
}

function escapeHTML(value) {
    const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value ?? "").replace(
        /[&<>"']/g,
        char => entities[char]
    );
}

function normalize(value) {
    return String(value ?? "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");
}


/* =========================================
   MULTIBAHASA
========================================= */

let language = readStorage("pesona-language", "id");

if (!["id", "en"].includes(language)) {
    language = "id";
}

const tr = (id, en) => language === "en" ? en : id;

const localize = value => Array.isArray(value)
    ? value[language === "en" ? 1 : 0]
    : value;

const dictionary = {

    price: [
        "Tarif wisata",
        "Travel cost"
    ],

    unknownPrice: [
        "Belum tersedia",
        "Not available"
    ],

    unknownUnit: [
        "Hubungi pengelola untuk mengetahui tarif.",
        "Contact the operator for current prices."
    ],

    priceNote: [
        "Tarif merupakan referensi dan dapat berubah sewaktu-waktu.",
        "Reference prices are subject to change."
    ],

    details: [
        "Lihat detail",
        "View details"
    ],

    maps: [
        "Buka Google Maps",
        "Open Google Maps"
    ],

    mapView: [
        "Lihat pada peta",
        "View on map"
    ],

    save: [
        "Simpan favorit",
        "Save favourite"
    ],

    remove: [
        "Hapus favorit",
        "Remove favourite"
    ],

    saved: [
        "disimpan ke favorit",
        "added to favourites"
    ],

    removed: [
        "dihapus dari favorit",
        "removed from favourites"
    ],

    all: [
        "Semua",
        "All"
    ],

    enlarge: [
        "Perbesar foto",
        "Enlarge photo"
    ],

    mapLoading: [
        "Memuat peta wisata...",
        "Loading tourism map..."
    ],

    mapError: [
        "Peta belum dapat dimuat. Periksa koneksi internet lalu coba kembali.",
        "The map could not load. Check your internet connection and try again."
    ],

    noCoords: [
        "Titik belum terverifikasi. Gunakan Google Maps.",
        "Location not verified. Please use Google Maps."
    ],

    referenceLocation: [
        "Lokasi referensi",
        "Reference location"
    ]

};

const t = key => localize(dictionary[key]);

/* SIMPAN TEKS INDONESIA */

$$("[data-en]").forEach(element => {
    element.dataset.idText = element.textContent.trim();
});

$$("[data-placeholder-en]").forEach(element => {
    element.dataset.placeholderId = element.placeholder;
});


/* =========================================
   CATEGORY DATABASE
========================================= */

const categories = {

    pulau: {
        label: ["Pulau", "Island"],
        color: "#168d89"
    },

    pantai: {
        label: ["Pantai", "Beach"],
        color: "#c69a4c"
    },

    "air-terjun": {
        label: ["Air Terjun", "Waterfall"],
        color: "#397eaf"
    },

    alam: {
        label: ["Alam", "Nature"],
        color: "#56854b"
    }

};


/* =========================================
   DATABASE 16 DESTINASI

   Tarif dan koordinat memakai referensi
   sebelumnya.

   coords: null = belum terverifikasi.
========================================= */

const destinations = [

    /* PULAU */

    {
        id: "pahawang",
        name: "Pulau Pahawang",
        short: "Pahawang",
        category: "pulau",
        image: "pahawang.jpg",
        location: "Marga Punduh",

        description: [
            "Pulau tropis dengan air laut jernih dan keindahan terumbu karang.",
            "A tropical island with clear waters and beautiful coral reefs."
        ],

        price: [
            "Mulai Rp190.000",
            "From IDR 190,000"
        ],

        unit: [
            "Referensi paket wisata per orang, bukan tiket masuk.",
            "Reference tour package per person, not an entrance fee."
        ],

        coords: [-5.66499, 105.22582]
    },

    {
        id: "kelagian",
        name: "Pulau Kelagian",
        short: "Kelagian",
        category: "pulau",
        image: "kelagian.jpg",
        location: "Kabupaten Pesawaran",

        description: [
            "Hamparan pasir putih dengan panorama laut tropis yang memikat.",
            "White sandy beaches and captivating tropical seascapes."
        ],

        coords: [-5.63565, 105.23522]
    },

    {
        id: "legundi",
        name: "Pulau Legundi",
        short: "Legundi",
        category: "pulau",
        image: "legundi.jpg",
        location: "Punduh Pidada",

        description: [
            "Panorama pesisir alami dengan suasana pulau yang menenangkan.",
            "Natural coastal scenery and a peaceful island atmosphere."
        ],

        coords: [-5.82051, 105.26550]
    },


    /* PANTAI */

    {
        id: "sari-ringgung",
        name: "Pantai Sari Ringgung",
        short: "Sari Ringgung",
        category: "pantai",
        image: "sari-ringgung.jpg",
        location: "Teluk Pandan",

        description: [
            "Pantai eksotis dengan daya tarik pasir timbul dan panorama laut.",
            "An exotic beach featuring sandbars and beautiful sea views."
        ],

        price: [
            "Rp20.000–25.000",
            "IDR 20,000–25,000"
        ],

        unit: [
            "Referensi tiket per orang.",
            "Reference entrance fee per person."
        ],

        coords: [-5.55737, 105.25165]
    },

    {
        id: "mutun",
        name: "Pantai Mutun",
        short: "Mutun",
        category: "pantai",
        image: "mutun.jpg",
        location: "Teluk Pandan",

        description: [
            "Destinasi pantai yang menarik untuk rekreasi bersama keluarga.",
            "An inviting beach destination for family recreation."
        ],

        price: [
            "Rp25.000",
            "IDR 25,000"
        ],

        unit: [
            "Referensi tiket per orang.",
            "Reference entrance fee per person."
        ],

        coords: [-5.51654, 105.26403]
    },

    {
        id: "ketapang",
        name: "Pantai Ketapang",
        short: "Ketapang",
        category: "pantai",
        image: "ketapang.webp",
        location: "Batu Menyan, Teluk Pandan",

        description: [
            "Panorama pesisir sekaligus kawasan akses menuju wisata pulau.",
            "Coastal scenery and access to nearby island destinations."
        ],

        price: [
            "Rp25.000–50.000",
            "IDR 25,000–50,000"
        ],

        unit: [
            "Referensi motor Rp25.000 dan mobil Rp50.000.",
            "Reference vehicle fees: IDR 25,000 per motorcycle and IDR 50,000 per car."
        ],

        coords: [-5.58742, 105.23850]
    },

    {
        id: "klara",
        name: "Pantai Klara",
        short: "Klara",
        category: "pantai",
        image: "klara.jpg",
        location: "Padang Cermin",

        description: [
            "Pantai tropis dengan deretan pohon kelapa dan pemandangan laut.",
            "A tropical beach lined with coconut trees and scenic sea views."
        ],

        price: [
            "Rp15.000–20.000",
            "IDR 15,000–20,000"
        ],

        unit: [
            "Referensi tarif akses; konfirmasi satuan tiket.",
            "Reference access fee; confirm the ticket type."
        ],

        coords: [-5.57955, 105.21328]
    },


    /* AIR TERJUN */

    {
        id: "lubuk-law",
        name: "Air Terjun Lubuk Law",
        short: "Lubuk Law",
        category: "air-terjun",
        image: "lubuklaw.jpeg",
        location: "Kabupaten Pesawaran",

        description: [
            "Air terjun alami yang dikelilingi pepohonan dan suasana hutan.",
            "A natural waterfall surrounded by trees and forest scenery."
        ],

        coords: null
    },

    {
        id: "talang-rabun",
        name: "Air Terjun Talang Rabun",
        short: "Talang Rabun",
        category: "air-terjun",
        image: "talangrabun.webp",
        location: "Kabupaten Pesawaran",

        description: [
            "Pesona air terjun tersembunyi dengan lingkungan alam yang hijau.",
            "A hidden waterfall surrounded by lush natural landscapes."
        ],

        coords: [-5.60368, 105.02109]
    },

    {
        id: "air-terjun-betung",
        name: "Air Terjun Gunung Betung",
        short: "Air Terjun Betung",
        category: "air-terjun",
        image: "gunungbetung.jpeg",
        location: "Kawasan Gunung Betung",

        description: [
            "Perpaduan panorama hutan, perbukitan, dan aliran air alami.",
            "A combination of forest scenery, hills and natural flowing water."
        ],

        coords: null
    },

    {
        id: "ciupang",
        name: "Air Terjun Ciupang",
        short: "Ciupang",
        category: "air-terjun",
        image: "ciupang.jpg",
        location: "Sumber Jaya, Way Ratai",

        description: [
            "Air terjun dengan formasi bebatuan unik dan suasana alam yang asri.",
            "A waterfall with distinctive rock formations and natural scenery."
        ],

        coords: [-5.58142, 105.02253]
    },

    {
        id: "talang-mulya",
        name: "Air Terjun Talang Mulya",
        short: "Talang Mulya",
        category: "air-terjun",
        image: "talangmulya.jpg",
        location: "Talang Mulya, Teluk Pandan",

        description: [
            "Pengalaman menjelajahi jalur alam menuju kawasan air terjun.",
            "An adventure through natural trails leading to a waterfall."
        ],

        price: [
            "Mulai Rp15.000",
            "From IDR 15,000"
        ],

        unit: [
            "Referensi biaya atraksi ASDA; konfirmasi objek wisata.",
            "Reference price for the ASDA attraction; confirm the destination."
        ],

        coords: null
    },


    /* ALAM */

    {
        id: "gunung-pesawaran",
        name: "Gunung Pesawaran",
        short: "Gunung Pesawaran",
        category: "alam",
        image: "pesawaran.jpg",
        location: "Kabupaten Pesawaran",

        description: [
            "Bentang alam pegunungan dengan panorama hijau yang memikat.",
            "Mountain landscapes with captivating green panoramas."
        ],

        coords: [-5.50000, 105.08333]
    },

    {
        id: "nirwana",
        name: "Puncak Nirwana",
        short: "Puncak Nirwana",
        category: "alam",
        image: "nirwana.jpeg",
        location: "Harapan Jaya, Way Ratai",

        description: [
            "Panorama alam dan suasana perbukitan yang menenangkan.",
            "Natural panoramas and peaceful hillside scenery."
        ],

        coords: null
    },

    {
        id: "ratai",
        name: "Gunung Ratai",
        short: "Gunung Ratai",
        category: "alam",
        image: "ratai.webp",
        location: "Kawasan Way Ratai",

        description: [
            "Bentang alam pegunungan dengan vegetasi hijau dan jalur petualangan.",
            "Mountain landscapes with green vegetation and adventure trails."
        ],

        coords: [-5.51329, 105.09512]
    },

    {
        id: "betung",
        name: "Gunung Betung",
        short: "Gunung Betung",
        category: "alam",
        image: "betung.jpeg",
        location: "Kawasan Tahura Wan Abdul Rachman",

        description: [
            "Pesona hutan alami dan panorama jalur pendakian yang hijau.",
            "Natural forest beauty and scenic green hiking trails."
        ],

        coords: [-5.43333, 105.16667]
    }

];


const data = destinations.map(destination => ({
    ...categories[destination.category],
    coords: null,
    ...destination
}));

function findDestination(id) {
    return data.find(d => d.id === id);
}

function getPrice(d) {
    return d.price
        ? localize(d.price)
        : t("unknownPrice");
}

function getUnit(d) {
    return d.unit
        ? localize(d.unit)
        : t("unknownUnit");
}

function mapsUrl(d) {

    const query = d
        ? `${d.name}, ${d.location}, Lampung, Indonesia`
        : "Kabupaten Pesawaran, Lampung, Indonesia";

    return "https://www.google.com/maps/search/?api=1&query="
        + encodeURIComponent(query);
}


/* =========================================
   APPLICATION STATE
========================================= */

const cards = $("#cards");
const search = $("#search");
const sort = $("#sort");
const filters = $("#filters");

const detail = $("#detail");
const lightbox = $("#lightbox");

let activeFilter = "all";
let visibleLimit = 6;
let currentDetail = null;
let favorites = new Set();

try {
    const stored = JSON.parse(
        readStorage("pesona-favorites-v4", "[]")
    );

    if (Array.isArray(stored)) {
        favorites = new Set(stored);
    }
} catch {}


/* =========================================
   TOAST NOTIFICATION
========================================= */

let toastTimer;

function showToast(message) {

    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


/* =========================================
   DESTINATION CARD
========================================= */

function createCard(d, index, animate = true) {

    const saved = favorites.has(d.id);

    return `
        <article
            class="destination-card ${animate ? "card-appear" : ""}"
            style="--delay:${Math.min(index, 5) * 60}ms">

            <div class="card-image">

                <img
                    src="pict/${d.image}"
                    alt="${escapeHTML(d.name)}"
                    loading="lazy"
                    decoding="async">

                <span class="category-label">
                    ${escapeHTML(localize(d.label))}
                </span>

                <button
                    type="button"
                    class="favorite-btn"
                    data-save="${d.id}"
                    aria-pressed="${saved}"
                    aria-label="${escapeHTML(
                        (saved ? t("remove") : t("save"))
                        + " " + d.name
                    )}">

                    ${saved ? "♥" : "♡"}

                </button>

            </div>

            <div class="card-body">

                <span class="card-location">
                    ${escapeHTML(d.location)}
                </span>

                <h3>${escapeHTML(d.name)}</h3>

                <p>
                    ${escapeHTML(localize(d.description))}
                </p>

                <div class="card-bottom">

                    <div class="card-price">
                        <small>${t("price")}</small>
                        <strong>${escapeHTML(getPrice(d))}</strong>
                        <small>${escapeHTML(getUnit(d))}</small>
                    </div>

                    <button
                        type="button"
                        class="detail-btn"
                        data-detail="${d.id}"
                        title="${t("details")}"
                        aria-label="${escapeHTML(
                            t("details") + " " + d.name
                        )}">

                        ↗

                    </button>

                </div>

            </div>

        </article>
    `;
}


/* =========================================
   SEARCH, FILTER DAN SORTING
========================================= */

function searchableText(d) {

    return normalize([
        d.name,
        d.short,
        d.location,
        ...d.label,
        ...d.description
    ].join(" "));
}

function getFilteredDestinations() {

    const keyword = normalize(search.value);

    const result = data.filter(d => {

        const categoryMatch =
            activeFilter === "all"
            || d.category === activeFilter
            || (
                activeFilter === "saved"
                && favorites.has(d.id)
            );

        return categoryMatch
            && searchableText(d).includes(keyword);
    });

    if (sort.value === "az") {
        result.sort((a, b) =>
            a.name.localeCompare(b.name, language)
        );
    }

    if (sort.value === "za") {
        result.sort((a, b) =>
            b.name.localeCompare(a.name, language)
        );
    }

    return result;
}

function renderDestinations(animate = true) {

    const result = getFilteredDestinations();
    const visible = result.slice(0, visibleLimit);

    cards.innerHTML = visible
        .map((d, index) => createCard(d, index, animate))
        .join("");

    updateResultCount(result.length);
}

function updateResultCount(total) {

    const visible = Math.min(visibleLimit, total);

    $("#count").textContent = tr(
        `${visible} dari ${total} destinasi`,
        `${visible} of ${total} destinations`
    );

    $("#empty").hidden = total > 0;
    $("#more").hidden = total <= visibleLimit;
}

function setFilter(value) {

    activeFilter = value;
    visibleLimit = 6;

    $$("#filters button").forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.dataset.filter === value)
        );

    });

    renderDestinations();
}

filters.addEventListener("click", event => {

    const button = event.target.closest("[data-filter]");

    if (button) {
        setFilter(button.dataset.filter);
    }
});

search.addEventListener("input", () => {
    visibleLimit = 6;
    renderDestinations(false);
});

sort.addEventListener("change", () => {
    visibleLimit = 6;
    renderDestinations();
});

$$("[data-jump]").forEach(link => {

    link.addEventListener("click", () => {

        search.value = "";
        setFilter(link.dataset.jump);

    });
});

$("#reset").addEventListener("click", () => {

    search.value = "";
    sort.value = "default";

    setFilter("all");
    search.focus();
});


/* LOAD MORE */

$("#more").addEventListener("click", () => {

    const previous = visibleLimit;

    visibleLimit += 6;

    const result = getFilteredDestinations();

    const additional = result.slice(
        previous,
        visibleLimit
    );

    cards.insertAdjacentHTML(
        "beforeend",
        additional.map((d, i) =>
            createCard(d, i)
        ).join("")
    );

    updateResultCount(result.length);

    if (result.length <= visibleLimit) {
        cards.children[previous]
            ?.querySelector(".detail-btn")
            ?.focus({ preventScroll: true });
    }
});


/* =========================================
   FAVORITES
========================================= */

function toggleFavorite(id, button) {

    const d = findDestination(id);

    if (!d) return;

    if (favorites.has(id)) {

        favorites.delete(id);
        showToast(`${d.name} ${t("removed")}`);

    } else {

        favorites.add(id);
        showToast(`${d.name} ${t("saved")}`);

    }

    writeStorage(
        "pesona-favorites-v4",
        JSON.stringify([...favorites])
    );

    if (activeFilter === "saved") {

        renderDestinations(false);

        filters.querySelector('[data-filter="saved"]')
            ?.focus({ preventScroll: true });

    } else {

        const saved = favorites.has(id);

        button.textContent = saved ? "♥" : "♡";

        button.setAttribute(
            "aria-pressed",
            String(saved)
        );

        button.setAttribute(
            "aria-label",
            `${saved ? t("remove") : t("save")} ${d.name}`
        );
    }
}


/* =========================================
   MODAL CONTROLLER
========================================= */

function openDialog(dialog) {

    if (!dialog.open) {
        dialog.showModal();
    }

    document.body.classList.add("locked");
}

[detail, lightbox].forEach(dialog => {

    dialog.addEventListener("close", () => {

        if (!detail.open && !lightbox.open) {
            document.body.classList.remove("locked");
        }

    });

    dialog.addEventListener("click", event => {

        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        const outside =
            event.clientX < rect.left
            || event.clientX > rect.right
            || event.clientY < rect.top
            || event.clientY > rect.bottom;

        if (outside) {
            dialog.close();
        }

    });
});


/* =========================================
   DETAIL WISATA SIMPLE

   Hanya:
   - Foto
   - Nama
   - Lokasi
   - Tarif
   - Tombol peta
========================================= */

function openDetail(id) {

    const d = findDestination(id);

    if (!d) return;

    currentDetail = id;

    $("#detailBody").innerHTML = `

        <img
            class="detail-cover"
            src="pict/${d.image}"
            alt="${escapeHTML(d.name)}">

        <div class="detail-content">

            <span class="eyebrow">
                ${escapeHTML(localize(d.label))}
            </span>

            <h2 id="detailTitle">
                ${escapeHTML(d.name)}
            </h2>

            <span class="detail-location">
                ${escapeHTML(d.location)} · Lampung, Indonesia
            </span>

            <div class="ticket-box">

                <div class="ticket-icon">

                    <svg viewBox="0 0 24 24" aria-hidden="true">

                        <path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/>

                        <path d="M14 6v3M14 11v2M14 15v3"/>

                    </svg>

                </div>

                <div class="ticket-info">

                    <small>${t("price")}</small>

                    <strong>
                        ${escapeHTML(getPrice(d))}
                    </strong>

                    <p>
                        ${escapeHTML(getUnit(d))}
                    </p>

                </div>

            </div>

            ${d.price ? `
                <p class="detail-note">
                    ${t("priceNote")}
                </p>
            ` : ""}

            <div class="detail-actions">

                <button
                    type="button"
                    class="button button-outline"
                    data-show-map="${d.id}">

                    ${t("mapView")} ⌖

                </button>

                <a
                    class="button button-dark"
                    href="${escapeHTML(mapsUrl(d))}"
                    target="_blank"
                    rel="noopener noreferrer">

                    ${t("maps")} ↗

                </a>

            </div>

        </div>
    `;

    openDialog(detail);

    detail.scrollTop = 0;

    $("#detailClose").focus({
        preventScroll: true
    });
}


/* CARD CLICK EVENTS */

cards.addEventListener("click", event => {

    const favoriteButton =
        event.target.closest("[data-save]");

    const detailButton =
        event.target.closest("[data-detail]");

    if (favoriteButton) {

        toggleFavorite(
            favoriteButton.dataset.save,
            favoriteButton
        );

    }

    if (detailButton) {

        openDetail(detailButton.dataset.detail);

    }
});

$("#detailClose").addEventListener("click", () => {
    detail.close();
});

detail.addEventListener("close", () => {
    if (!detail.open) {
        currentDetail = null;
    }
});


/* LIHAT PADA PETA */

$("#detailBody").addEventListener("click", event => {

    const button = event.target.closest("[data-show-map]");

    if (!button) return;

    const id = button.dataset.showMap;

    detail.close();
    document.body.classList.remove("locked");

    focusDestination(id);

    requestAnimationFrame(() => {

        $("#map").scrollIntoView({
            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"
        });

        $(`[data-map-select="${id}"]`)
            ?.focus({ preventScroll: true });

    });
});


/* =========================================
   PHOTO GALLERY
========================================= */

const galleryIds = [
    "pahawang",
    "sari-ringgung",
    "kelagian",
    "ciupang",
    "betung"
];

const gallery = galleryIds
    .map(findDestination)
    .filter(Boolean);

let photoIndex = 0;

function renderGallery(animate = false) {

    $("#galleryGrid").innerHTML = gallery
        .map((d, index) => `

            <button
                type="button"
                class="gallery-item ${animate ? "reveal" : "visible"}"
                data-photo="${index}"
                style="--delay:${index * 70}ms"
                aria-label="${escapeHTML(
                    t("enlarge") + " " + d.name
                )}">

                <img
                    src="pict/${d.image}"
                    alt="${escapeHTML(d.name)}"
                    loading="lazy"
                    decoding="async">

                <span class="gallery-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="gallery-expand">↗</span>

                <span class="gallery-info">

                    <small>
                        ${escapeHTML(
                            localize(d.label).toUpperCase()
                        )}
                    </small>

                    <strong>
                        ${escapeHTML(d.name)}
                    </strong>

                </span>

            </button>

        `)
        .join("");
}

function showPhoto(index) {

    photoIndex =
        (index + gallery.length) % gallery.length;

    const d = gallery[photoIndex];
    const photo = $("#photo");

    photo.classList.remove("photo-transition");

    photo.src = `pict/${d.image}`;
    photo.alt = d.name;

    $("#photoCaption").textContent = d.name;

    $("#photoNumber").textContent =
        `${photoIndex + 1} / ${gallery.length}`;

    void photo.offsetWidth;

    photo.classList.add("photo-transition");
}

$("#galleryGrid").addEventListener("click", event => {

    const button = event.target.closest("[data-photo]");

    if (!button) return;

    showPhoto(Number(button.dataset.photo));

    openDialog(lightbox);

    $("#photoClose").focus();
});

$("#photoPrev").addEventListener("click", () => {
    showPhoto(photoIndex - 1);
});

$("#photoNext").addEventListener("click", () => {
    showPhoto(photoIndex + 1);
});

$("#photoClose").addEventListener("click", () => {
    lightbox.close();
});


/* GALERI SWIPE MOBILE */

let touchStart = null;

$("#photo").addEventListener("touchstart", event => {

    touchStart = event.touches.length === 1
        ? {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY
        }
        : null;

}, { passive: true });

$("#photo").addEventListener("touchend", event => {

    if (!touchStart) return;

    const dx =
        event.changedTouches[0].clientX - touchStart.x;

    const dy =
        event.changedTouches[0].clientY - touchStart.y;

    if (
        Math.abs(dx) > 50
        && Math.abs(dx) > Math.abs(dy) * 1.4
    ) {
        showPhoto(photoIndex + (dx < 0 ? 1 : -1));
    }

    touchStart = null;

}, { passive: true });

$("#photo").addEventListener("touchcancel", () => {
    touchStart = null;
});


/* =========================================
   PREMIUM INTERACTIVE MAP

   MapLibre + OpenFreeMap
   Tidak menggunakan Google Maps iframe.
========================================= */

const MAP_STYLES = {

    light: "https://tiles.openfreemap.org/styles/positron",

    dark: "https://tiles.openfreemap.org/styles/dark"

};


/* SATELLITE STYLE

   Sentinel-2 cloudless 2020.
   Untuk penggunaan nonkomersial.
*/

function createSatelliteStyle() {

    return {
        version: 8,

        sources: {

            satellite: {

                type: "raster",

                tiles: [
                    "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg"
                ],

                tileSize: 256,

                maxzoom: 13,

                attribution:
                    'Sentinel-2 cloudless — <a href="https://cloudless.eox.at/" target="_blank" rel="noopener">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2020)'

            }

        },

        layers: [

            {
                id: "satellite-layer",
                type: "raster",
                source: "satellite",
                paint: {
                    "raster-saturation": .12,
                    "raster-contrast": .1
                }
            }

        ]
    };
}


let map = null;
let mapBounds = null;
let mapReady = false;
let mapMode = "light";
let selectedMapId = null;
let mapCardOpen = false;

let mapLoadTimer = null;
let pendingMapReady = null;
let mapStatusKey = null;
let mapStatusError = false;
let mapErrorCount = 0;

const markers = new Map();

function lngLat(d) {
    return [d.coords[1], d.coords[0]];
}

function selectedDestination() {
    return findDestination(selectedMapId) || null;
}

function getMapStyle(mode) {

    if (mode === "satellite") {
        return createSatelliteStyle();
    }

    return MAP_STYLES[mode] || MAP_STYLES.light;
}


/* =========================================
   MAP STATUS & ERROR HANDLING
========================================= */

function setMapStatus(key = null, error = false) {

    mapStatusKey = key;
    mapStatusError = error;

    $("#mapStatus").hidden = !key;

    $("#mapStatusText").textContent =
        key ? t(key) : "";

    $("#retryMap").hidden = !error;
}

function cancelMapWait() {

    clearTimeout(mapLoadTimer);

    if (map && pendingMapReady) {
        map.off("idle", pendingMapReady);
    }

    pendingMapReady = null;
}

function showMapError() {

    cancelMapWait();

    mapReady = false;

    setMapStatus("mapError", true);
}


/* MENUNGGU PETA SIAP */

function waitForMap() {

    cancelMapWait();

    mapReady = false;
    mapErrorCount = 0;

    setMapStatus("mapLoading");

    const instance = map;

    pendingMapReady = () => {

        if (map !== instance) return;

        if (!map.isStyleLoaded()) return;

        if (mapErrorCount >= 3) {

            showMapError();

            return;
        }

        cancelMapWait();

        mapReady = true;

        setMapStatus(null);

        updateMapSelection();
        updateMapCamera(false);
    };

    map.on("idle", pendingMapReady);

    mapLoadTimer = setTimeout(() => {

        if (!mapReady && map === instance) {
            showMapError();
        }

    }, 18000);
}


/* =========================================
   MAP DESTINATION BUTTONS
========================================= */

function renderMapList() {

    $("#mapList").innerHTML = `

        <button
            type="button"
            class="map-chip"
            data-map-select="all"
            aria-pressed="${selectedMapId === null}">

            ↻ ${t("all")}

        </button>

        ${data.map(d => `

            <button
                type="button"
                class="map-chip ${d.coords ? "" : "unmapped"}"
                data-map-select="${d.id}"
                aria-pressed="${selectedMapId === d.id}"
                title="${escapeHTML(d.name)}">

                <i style="--pin:${d.color}"></i>

                ${escapeHTML(d.short)}

            </button>

        `).join("")}

    `;
}


/* =========================================
   FLOATING MAP CARD
========================================= */

function renderMapSelection(animate = false) {

    const panel = $("#mapSelection");

    const d = selectedDestination();

    if (!d || !mapCardOpen) {

        panel.hidden = true;
        panel.innerHTML = "";

        return;
    }

    panel.innerHTML = `

        <img
            src="pict/${d.image}"
            alt="${escapeHTML(d.name)}">

        <div class="map-selection-info">

            <small>
                ${escapeHTML(
                    localize(d.label).toUpperCase()
                )}
            </small>

            <h3>
                ${escapeHTML(d.name)}
            </h3>

            <p>
                ${escapeHTML(getPrice(d))}
            </p>

            ${d.coords ? "" : `
                <p class="coordinate-note">
                    ${t("noCoords")}
                </p>
            `}

            <div class="map-card-actions">

                <button
                    type="button"
                    data-map-detail="${d.id}">

                    ${t("details")}

                </button>

                <a
                    href="${escapeHTML(mapsUrl(d))}"
                    target="_blank"
                    rel="noopener noreferrer">

                    Google Maps ↗

                </a>

            </div>

        </div>

        <button
            type="button"
            class="map-card-close"
            aria-label="${tr("Tutup kartu", "Close card")}">

            ×

        </button>
    `;

    panel.hidden = false;

    if (animate) {

        panel.classList.remove("map-selection-appear");

        void panel.offsetWidth;

        panel.classList.add("map-selection-appear");
    }
}

$("#mapSelection").addEventListener("click", event => {

    const detailButton =
        event.target.closest("[data-map-detail]");

    const closeButton =
        event.target.closest(".map-card-close");

    if (detailButton) {

        openDetail(detailButton.dataset.mapDetail);

    }

    if (closeButton) {

        mapCardOpen = false;

        renderMapSelection();

        const chip = $(
            `[data-map-select="${selectedMapId || "all"}"]`
        );

        chip?.focus({ preventScroll: true });
    }
});


/* =========================================
   UPDATE MAP SELECTION
========================================= */

function updateMapSelection(animate = false) {

    $$(".map-chip").forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(
                button.dataset.mapSelect
                === (selectedMapId || "all")
            )
        );

    });

    markers.forEach((marker, id) => {

        const active = id === selectedMapId;

        marker.getElement().classList.toggle(
            "selected",
            active
        );

        marker.getElement().setAttribute(
            "aria-pressed",
            String(active)
        );

    });

    $("#mapLink").href = mapsUrl(
        selectedDestination()
    );

    renderMapSelection(animate);
}


/* =========================================
   CREATE CUSTOM MAP MARKERS
========================================= */

function createMarkers() {

    markers.forEach(marker => marker.remove());

    markers.clear();

    mapBounds = new maplibregl.LngLatBounds();

    data.forEach(d => {

        if (!d.coords) return;

        const element = document.createElement("button");

        element.type = "button";

        element.className = "map-marker";

        element.style.setProperty("--pin", d.color);

        element.title = d.name;

        element.setAttribute("aria-label", d.name);

        element.setAttribute("aria-pressed", "false");

        element.innerHTML = `

            <span class="map-pin"></span>

            <span class="marker-name">
                ${escapeHTML(d.name)}
            </span>

        `;

        const marker = new maplibregl.Marker({

            element,

            anchor: "bottom"

        })
            .setLngLat(lngLat(d))
            .addTo(map);

        element.addEventListener("click", event => {

            event.stopPropagation();

            focusDestination(d.id);

        });

        markers.set(d.id, marker);

        mapBounds.extend(lngLat(d));
    });
}


/* =========================================
   MAP CAMERA ANIMATION
========================================= */

function fitAllDestinations(animate = true) {

    if (!map || !mapBounds) return;

    const padding = window.innerWidth <= 520

        ? {
            top: 65,
            bottom: 60,
            left: 25,
            right: 25
        }

        : {
            top: 75,
            bottom: 65,
            left: 45,
            right: 45
        };

    map.stop();

    map.fitBounds(mapBounds, {

        padding,

        maxZoom: 11,

        duration:
            animate && !reducedMotion.matches
                ? 1000
                : 0

    });
}

function updateMapCamera(animate = true) {

    if (!map || !mapReady) return;

    const d = selectedDestination();

    map.resize();

    if (!d || !d.coords) {

        fitAllDestinations(animate);

        return;
    }

    map.stop();

    const cameraOptions = {

        center: lngLat(d),

        zoom: mapMode === "satellite"
            ? 13
            : 13.7,

        bearing: 0,

        pitch: 0,

        padding: {
            top: 45,
            bottom: 130,
            left: 15,
            right: 15
        }

    };

    if (reducedMotion.matches || !animate) {

        map.jumpTo(cameraOptions);

    } else {

        map.flyTo({

            ...cameraOptions,

            duration: 1250,

            essential: false

        });

    }
}


/* =========================================
   INITIALIZE PREMIUM MAP

   Tanpa pemeriksaan supported() lama.
   Jika WebGL gagal, tampilkan pesan
   dan tombol muat ulang.
========================================= */

function initializeMap() {

    if (map) return;

    if (typeof maplibregl === "undefined") {

        showMapError();

        return;
    }

    try {

        setMapStatus("mapLoading");

        map = new maplibregl.Map({

            container: "pesonaMap",

            style: getMapStyle(mapMode),

            center: [105.17, -5.58],

            zoom: 10,

            minZoom: 7,

            maxZoom: 18,

            pitch: 0,

            bearing: 0,

            scrollZoom: false,

            dragRotate: false,

            pitchWithRotate: false,

            attributionControl: false

        });


        /* ATTRIBUTION */

        map.addControl(

            new maplibregl.AttributionControl({
                compact: true
            }),

            "bottom-right"

        );


        /* ZOOM */

        map.addControl(

            new maplibregl.NavigationControl({

                showCompass: false,

                visualizePitch: false

            }),

            "bottom-right"

        );


        /* SCALE */

        map.addControl(

            new maplibregl.ScaleControl({
                unit: "metric"
            }),

            "bottom-left"

        );


        /* ERROR HANDLING */

        map.on("error", event => {

            console.warn(
                "PESONA Map:",
                event.error?.message
            );

            if (!mapReady) {
                mapErrorCount++;
            }

        });


        /* MARKERS */

        createMarkers();

        updateMapSelection();


        /* WAIT UNTIL TILES ARE READY */

        waitForMap();


        /* SCROLL ZOOM AFTER INTERACTION */

        map.on("click", () => {
            map?.scrollZoom.enable();
        });

        $("#pesonaMap").onmouseleave = () => {
            map?.scrollZoom.disable();
        };

    } catch (error) {

        console.warn(
            "Peta tidak dapat diinisialisasi:",
            error
        );

        destroyMap();

        showMapError();
    }
}


/* =========================================
   DESTROY / RELOAD MAP
========================================= */

function destroyMap() {

    cancelMapWait();

    markers.forEach(marker => {
        marker.remove();
    });

    markers.clear();

    if (map) {

        try {

            map.remove();

        } catch {}

    }

    map = null;
    mapBounds = null;
    mapReady = false;
}

$("#retryMap").addEventListener("click", () => {

    destroyMap();

    initializeMap();

});


/* =========================================
   SELECT DESTINATION
========================================= */

function focusDestination(id) {

    const d = findDestination(id);

    if (!d) return;

    selectedMapId = id;

    mapCardOpen = true;

    updateMapSelection(true);

    initializeMap();

    updateMapCamera();

}


/* RESET MAP */

function resetMap() {

    selectedMapId = null;

    mapCardOpen = false;

    updateMapSelection();

    initializeMap();

    fitAllDestinations();
}


/* DESTINATION EVENTS */

$("#mapList").addEventListener("click", event => {

    const button =
        event.target.closest("[data-map-select]");

    if (!button) return;

    const id = button.dataset.mapSelect;

    if (id === "all") {

        resetMap();

    } else {

        focusDestination(id);

    }
});

$("#resetMap").addEventListener("click", resetMap);


/* =========================================
   MAP STYLE SWITCHER

   PENANDA TETAP ADA KETIKA
   BERPINDAH MODE PETA
========================================= */

function switchMapStyle(mode) {

    if (!["light", "dark", "satellite"].includes(mode)) {
        return;
    }

    if (mode === mapMode && mapReady) return;

    mapMode = mode;

    $$(".map-layer-control button").forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.dataset.style === mode)
        );

    });

    if (!map) {

        initializeMap();

        return;
    }

    try {

        map.stop();

        waitForMap();

        map.setStyle(

            getMapStyle(mode),

            { diff: false }

        );

    } catch (error) {

        console.warn(error);

        showMapError();

    }
}

$$(".map-layer-control button").forEach(button => {

    button.addEventListener("click", () => {

        switchMapStyle(button.dataset.style);

    });
});


/* RESPONSIVE MAP */

if ("ResizeObserver" in window) {

    const observer = new ResizeObserver(() => {

        if (map) {
            map.resize();
        }

    });

    observer.observe($("#pesonaMap"));
}


/* =========================================
   RESPONSIVE NAVIGATION
========================================= */

const header = $("#header");
const navMenu = $("#navMenu");
const menuToggle = $("#menuToggle");

function setMenu(open) {

    navMenu.classList.toggle("open", open);

    header.classList.toggle("menu-open", open);

    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    menuToggle.setAttribute(
        "aria-label",
        open
            ? tr("Tutup menu", "Close menu")
            : tr("Buka menu", "Open menu")
    );
}

menuToggle.addEventListener("click", () => {

    setMenu(
        !navMenu.classList.contains("open")
    );

});

$$("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {
        setMenu(false);
    });

});

document.addEventListener("click", event => {

    if (!header.contains(event.target)) {
        setMenu(false);
    }

});

window.matchMedia("(min-width: 1001px)")
    .addEventListener("change", event => {

        if (event.matches) {
            setMenu(false);
        }

    });


/* =========================================
   KEYBOARD INTERACTION
========================================= */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape"
        && navMenu.classList.contains("open")
    ) {

        setMenu(false);
        menuToggle.focus();

    }

    if (lightbox.open) {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            showPhoto(photoIndex + 1);
        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showPhoto(photoIndex - 1);
        }
    }
});


/* =========================================
   LANGUAGE SWITCHER
========================================= */

function applyLanguage(render = true) {

    document.documentElement.lang = language;

    document.title = tr(

        "PESONA | Pesawaran dalam Nuansa Alam",

        "PESONA | Discover the Beauty of Pesawaran"

    );

    $("#language").value = language;

    $$("[data-en]").forEach(element => {

        element.textContent = language === "en"

            ? element.dataset.en

            : element.dataset.idText;

    });

    $$("[data-placeholder-en]").forEach(element => {

        element.placeholder = language === "en"

            ? element.dataset.placeholderEn

            : element.dataset.placeholderId;

    });


    /* ACCESSIBILITY LABELS */

    const labels = [

        [
            "#language",
            "Pilih bahasa",
            "Select language"
        ],

        [
            "#search",
            "Cari destinasi",
            "Search destinations"
        ],

        [
            "#sort",
            "Urutkan destinasi",
            "Sort destinations"
        ],

        [
            "#navMenu",
            "Navigasi utama",
            "Main navigation"
        ],

        [
            "#detailClose",
            "Tutup detail",
            "Close details"
        ],

        [
            "#lightbox",
            "Galeri foto",
            "Photo gallery"
        ],

        [
            "#photoClose",
            "Tutup galeri",
            "Close gallery"
        ],

        [
            "#photoPrev",
            "Foto sebelumnya",
            "Previous photo"
        ],

        [
            "#photoNext",
            "Foto berikutnya",
            "Next photo"
        ],

        [
            "#resetMap",
            "Tampilkan semua lokasi",
            "Show all locations"
        ],

        [
            "#pesonaMap",
            "Peta interaktif Pesawaran",
            "Interactive map of Pesawaran"
        ],

        [
            "#backTop",
            "Kembali ke atas",
            "Back to top"
        ]

    ];

    labels.forEach(([selector, id, en]) => {

        $(selector)?.setAttribute(
            "aria-label",
            tr(id, en)
        );

    });

    $("#resetMap").title = tr(
        "Tampilkan semua lokasi",
        "Show all locations"
    );

    setMenu(false);

    if (!render) return;

    renderDestinations(false);

    renderGallery(false);

    renderMapList();

    updateMapSelection();

    if (detail.open && currentDetail) {

        openDetail(currentDetail);

    }

    if (mapStatusKey) {

        setMapStatus(
            mapStatusKey,
            mapStatusError
        );

    }
}

$("#language").addEventListener("change", event => {

    language = event.target.value === "en"

        ? "en"

        : "id";

    writeStorage("pesona-language", language);

    applyLanguage();
});


/* =========================================
   SCROLL REVEAL
========================================= */

let revealObserver = null;

function initializeReveal() {

    const elements = $$(".reveal");

    if (
        reducedMotion.matches
        || !("IntersectionObserver" in window)
    ) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;
    }

    revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            });
        },

        {
            threshold: .06
        }
    );

    $$(".experience-card").forEach((element, index) => {

        element.style.setProperty(
            "--delay",
            `${index * 70}ms`
        );

    });

    elements.forEach(element => {
        revealObserver.observe(element);
    });

    document.documentElement.classList.add("js");
}

reducedMotion.addEventListener("change", event => {

    if (event.matches) {

        revealObserver?.disconnect();

        $$(".reveal").forEach(element => {

            element.classList.add("visible");

        });

        $("#heroImage").style.setProperty(
            "--parallax",
            "0px"
        );

        map?.stop();
    }
});


/* =========================================
   SCROLL PROGRESS & PARALLAX
========================================= */

const navLinks = $$("#navMenu a");

const sections = navLinks

    .map(link => $(link.getAttribute("href")))

    .filter(Boolean);

let scrollPending = false;

function updateScroll() {

    const y = Math.max(window.scrollY, 0);

    const totalHeight =
        document.documentElement.scrollHeight
        - window.innerHeight;

    const progress = totalHeight > 0

        ? Math.min(y / totalHeight, 1)

        : 0;

    $("#scrollProgress").style.transform =
        `scaleX(${progress})`;

    header.classList.toggle(
        "scrolled",
        y > 30
    );

    $("#backTop").hidden = y < 400;


    /* PARALLAX */

    if (
        !reducedMotion.matches
        && window.innerWidth > 768
        && y < $("#home").offsetHeight
    ) {

        $("#heroImage").style.setProperty(

            "--parallax",

            `${Math.min(y * .04, 10)}px`

        );

    } else {

        $("#heroImage").style.setProperty(
            "--parallax",
            "0px"
        );

    }


    /* ACTIVE NAVIGATION */

    let activeSection = "home";

    sections.forEach(section => {

        if (
            section.getBoundingClientRect().top <= 125
        ) {

            activeSection = section.id;

        }
    });

    if (totalHeight > 0 && y >= totalHeight - 4) {

        activeSection = "map";

    }

    navLinks.forEach(link => {

        const active =

            link.getAttribute("href")

            === `#${activeSection}`;

        link.classList.toggle("active", active);

        if (active) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute("aria-current");

        }
    });

    scrollPending = false;
}

window.addEventListener("scroll", () => {

    if (scrollPending) return;

    scrollPending = true;

    requestAnimationFrame(updateScroll);

}, { passive: true });

window.addEventListener("resize", () => {

    updateScroll();

    map?.resize();

});


/* =========================================
   OPENING ANIMATION
========================================= */

function finishOpening() {

    $("#preloader").classList.add("finished");

    document.documentElement.classList.add("ready");
}

function initializeOpening() {

    if (reducedMotion.matches) {

        finishOpening();

    } else {

        setTimeout(finishOpening, 850);

    }
}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

$("#year").textContent =
    new Date().getFullYear();

$("#totalDestinations").textContent =
    data.length;

applyLanguage(false);

renderDestinations(false);

renderGallery(true);

renderMapList();

initializeReveal();

initializeOpening();

updateScroll();

setMapStatus("mapLoading");


/* =========================================
   LAZY LOAD MAP
========================================= */

if ("IntersectionObserver" in window) {

    const mapObserver = new IntersectionObserver(

        (entries, observer) => {

            if (
                entries.some(entry => entry.isIntersecting)
            ) {

                initializeMap();

                observer.disconnect();

            }
        },

        {
            rootMargin: "200px"
        }

    );

    mapObserver.observe($("#map"));

} else {

    initializeMap();

}


/* NAVIGASI LANGSUNG MENU PETA */

$$('a[href="#map"]').forEach(link => {

    link.addEventListener("click", () => {

        initializeMap();

    });

});


window.addEventListener("load", updateScroll);

console.log(
    "PESONA — Website berhasil diinisialisasi."
);

/* =====================================================
   PESONA — UPDATE RINCIAN TARIF 16 DESTINASI
===================================================== */

(() => {

    "use strict";

    /* =========================================
       FORMAT HARGA INDONESIA & INGGRIS
    ========================================= */

    const pair = (id, en) => [id, en];

    const formatID = number =>
        new Intl.NumberFormat("id-ID").format(number);

    const formatEN = number =>
        new Intl.NumberFormat("en-US").format(number);

    function money(min, max = min) {

        if (min === max) {

            return pair(
                `Rp${formatID(min)}`,
                `IDR ${formatEN(min)}`
            );

        }

        return pair(
            `Rp${formatID(min)}–${formatID(max)}`,
            `IDR ${formatEN(min)}–${formatEN(max)}`
        );

    }

    function from(number) {

        return pair(
            `Mulai Rp${formatID(number)}`,
            `From IDR ${formatEN(number)}`
        );

    }

    const free = pair("Gratis", "Free");

    const separate = pair(
        "Biaya terpisah",
        "Additional charge"
    );

    const variable = pair(
        "Bervariasi",
        "Varies"
    );

    function row(id, en, price, noteID = "", noteEN = "") {

        return {

            label: pair(id, en),

            price,

            note: pair(noteID, noteEN)

        };

    }


    /* =========================================
       DATABASE RINCIAN HARGA WISATA
    ========================================= */

    const pricing = {

        /* =====================================
           01. PULAU PAHAWANG
        ===================================== */

        "pahawang": {

            price: from(120000),

            unit: pair(
                "Paket wisata per orang · Dermaga Ketapang",
                "Tour package per person · Ketapang Harbour"
            ),

            rows: [

                row(
                    "Open trip 1 hari · 1–3 orang",
                    "One-day open trip · 1–3 people",
                    money(150000, 156000),
                    "Tarif per orang",
                    "Price per person"
                ),

                row(
                    "Open trip 1 hari · 4–5 orang",
                    "One-day open trip · 4–5 people",
                    money(135000),
                    "Tarif per orang",
                    "Price per person"
                ),

                row(
                    "Open trip 1 hari · 6–7 orang",
                    "One-day open trip · 6–7 people",
                    money(120000, 125000),
                    "Tarif per orang",
                    "Price per person"
                ),

                row(
                    "Paket menginap 2 hari 1 malam",
                    "2 days, 1 night package",
                    money(450000, 700000),
                    "Per orang, tergantung penginapan dan titik keberangkatan.",
                    "Per person, depending on accommodation and departure point."
                )

            ],

            note: pair(
                "Harga paket menyesuaikan jumlah peserta, penginapan, dan titik keberangkatan. Tarif tersebut bukan tiket masuk pulau.",
                "Package prices depend on group size, accommodation and departure point. These are not island entrance fees."
            )

        },


        /* =====================================
           02. PULAU KELAGIAN
        ===================================== */

        "kelagian": {

            price: money(35000),

            unit: pair(
                "Tiket dan kapal lokal per orang",
                "Entrance and local boat per person"
            ),

            rows: [

                row(
                    "Tiket dan kapal lokal",
                    "Entrance and local boat",
                    money(35000),
                    "Per orang untuk perjalanan mandiri atau kunjungan dasar.",
                    "Per person for an independent or basic visit."
                ),

                row(
                    "Open trip Pahawang–Kelagian",
                    "Pahawang–Kelagian open trip",
                    money(120780, 156000),
                    "Per orang, 1 hari. Termasuk kapal, alat snorkeling dan makan siang.",
                    "Per person, one day. Includes boat, snorkelling equipment and lunch."
                ),

                row(
                    "Open trip Wayang–Kelagian",
                    "Wayang–Kelagian open trip",
                    money(600000, 650000),
                    "Per orang, 1 hari dengan rute pulau lebih luas.",
                    "Per person, one day with a wider island itinerary."
                ),

                row(
                    "Private trip 1 hari",
                    "One-day private trip",
                    money(2500000, 4500000),
                    "Tarif per grup",
                    "Price per group"
                ),

                row(
                    "Sewa alat snorkeling",
                    "Snorkelling equipment rental",
                    money(50000, 75000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Banana boat",
                    "Banana boat",
                    money(35000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Kano transparan",
                    "Transparent kayak",
                    money(50000),
                    "Per orang",
                    "Per person"
                )

            ],

            note: pair(
                "Biaya tambahan bersifat opsional dan menyesuaikan paket wisata yang dipilih.",
                "Additional activities are optional and depend on the selected tour package."
            )

        },


        /* =====================================
           03. PULAU LEGUNDI
        ===================================== */

        "legundi": {

            price: free,

            unit: pair(
                "Tiket masuk pulau · Kapal terpisah",
                "Island entrance · Boat not included"
            ),

            rows: [

                row(
                    "Tiket masuk pulau",
                    "Island entrance",
                    free,
                    "Menyesuaikan kontribusi atau kebijakan lokal apabila ada.",
                    "Subject to local contributions or policies, if applicable."
                ),

                row(
                    "Sewa perahu mandiri PP",
                    "Private return boat rental",
                    money(500000, 700000),
                    "Per grup, tergantung kapasitas kapal, titik keberangkatan dan negosiasi.",
                    "Per group, depending on boat capacity, departure point and negotiation."
                ),

                row(
                    "Private trip hari biasa · 1–5 orang",
                    "Weekday private trip · 1–5 people",
                    from(2600000),
                    "Paket 1 hari per grup",
                    "One-day package per group"
                ),

                row(
                    "Private trip hari biasa · 16–18 orang",
                    "Weekday private trip · 16–18 people",
                    money(9000000),
                    "Paket 1 hari per grup",
                    "One-day package per group"
                ),

                row(
                    "Private trip musim liburan · 1–5 orang",
                    "High-season private trip · 1–5 people",
                    from(3000000),
                    "Paket 1 hari per grup",
                    "One-day package per group"
                ),

                row(
                    "Private trip musim liburan · 16–20 orang",
                    "High-season private trip · 16–20 people",
                    money(12000000),
                    "Paket 1 hari per grup",
                    "One-day package per group"
                ),

                row(
                    "Open trip menginap dari luar kota",
                    "Overnight open trip from outside the city",
                    from(590000),
                    "Per orang. Mencakup ferry, transportasi darat, kapal, homestay dan makan.",
                    "Per person. Includes ferry, road transfers, boat, homestay and meals."
                )

            ],

            note: pair(
                "Private trip umumnya mencakup speedboat, makan siang, alat snorkeling, pemandu dan dokumentasi.",
                "Private trips generally include a speedboat, lunch, snorkelling equipment, guide and documentation."
            )

        },


        /* =====================================
           04. PANTAI SARI RINGGUNG
        ===================================== */

        "sari-ringgung": {

            price: money(20000, 25000),

            unit: pair(
                "Tiket masuk per orang",
                "Entrance fee per person"
            ),

            rows: [

                row(
                    "Tiket masuk pengunjung",
                    "Visitor entrance fee",
                    money(20000, 25000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Kendaraan roda dua",
                    "Motorcycle fee",
                    money(5000),
                    "Paket masuk atau parkir dapat berbeda.",
                    "Entrance or parking arrangements may vary."
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    money(10000)
                ),

                row(
                    "Skema tiket kendaraan tertentu",
                    "Selected vehicle admission packages",
                    money(100000),
                    "Alternatif skema tarif mobil.",
                    "Alternative car admission scheme."
                ),

                row(
                    "Minibus atau bus pariwisata",
                    "Minibus or tour bus",
                    money(200000, 400000)
                ),

                row(
                    "Sewa gazebo atau pondokan",
                    "Gazebo or shelter rental",
                    money(50000, 100000)
                ),

                row(
                    "Sewa tikar tambahan",
                    "Additional mat rental",
                    money(25000)
                ),

                row(
                    "Wahana air dan penyeberangan",
                    "Water activities and boat transfers",
                    separate,
                    "Kano, banana boat, jetski, snorkeling dan perahu menuju pasir timbul atau pulau sekitar.",
                    "Kayaking, banana boat, jet skiing, snorkelling and boat trips to sandbars or nearby islands."
                )

            ],

            note: pair(
                "Tarif kendaraan dan parkir dapat berbeda sesuai skema tiket dan kondisi operasional.",
                "Vehicle and parking fees may vary depending on admission arrangements and operating conditions."
            )

        },


        /* =====================================
           05. PANTAI MUTUN
        ===================================== */

        "mutun": {

            price: money(25000, 30000),

            unit: pair(
                "Tiket masuk per orang",
                "Entrance fee per person"
            ),

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(25000, 30000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(10000)
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    money(30000)
                ),

                row(
                    "Parkir bus kecil",
                    "Small bus parking",
                    money(75000)
                ),

                row(
                    "Parkir bus besar",
                    "Large bus parking",
                    money(100000)
                ),

                row(
                    "Sewa pondok atau gubuk",
                    "Shelter rental",
                    money(50000, 100000),
                    "Tergantung lokasi atau spot pantai.",
                    "Depends on the beach area."
                ),

                row(
                    "Bilas",
                    "Rinse facilities",
                    money(3000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Wahana air dan perahu",
                    "Water activities and boat trips",
                    separate
                )

            ],

            note: pair(
                "Harga dapat berbeda pada musim liburan dan setiap area pengelolaan pantai.",
                "Prices may vary during holidays and between beach operators."
            )

        },


        /* =====================================
           06. PANTAI KETAPANG
        ===================================== */

        "ketapang": {

            price: from(30000),

            unit: pair(
                "Tarif masuk kendaraan",
                "Vehicle admission fee"
            ),

            rows: [

                row(
                    "Motor",
                    "Motorcycle",
                    money(30000),
                    "Per unit kendaraan",
                    "Per vehicle"
                ),

                row(
                    "Mobil",
                    "Car",
                    money(50000),
                    "Per unit kendaraan",
                    "Per vehicle"
                ),

                row(
                    "Variasi tarif mobil",
                    "Alternative car fees",
                    money(50000, 60000),
                    "Berdasarkan variasi tarif pada waktu atau kondisi tertentu.",
                    "Reported variations depending on time or conditions."
                )

            ],

            note: pair(
                "Tarif kendaraan dapat berubah. Siapkan uang tunai karena beberapa area masih menggunakan pembayaran tunai.",
                "Vehicle fees may change. Bring cash because some areas still accept cash only."
            )

        },


        /* =====================================
           07. PANTAI KLARA
        ===================================== */

        "klara": {

            price: from(25000),

            unit: pair(
                "Tarif masuk kendaraan",
                "Vehicle admission fee"
            ),

            rows: [

                row(
                    "Motor",
                    "Motorcycle",
                    money(25000)
                ),

                row(
                    "Mobil",
                    "Car",
                    money(50000)
                ),

                row(
                    "Sewa kapal menuju pulau",
                    "Island boat rental",
                    money(450000),
                    "Per sewa, kapasitas sekitar 10 penumpang.",
                    "Per rental, approximately 10 passengers."
                ),

                row(
                    "Sewa gazebo atau pondok",
                    "Gazebo or shelter rental",
                    money(50000)
                ),

                row(
                    "Tarif gazebo referensi lama",
                    "Historical gazebo rental rate",
                    money(25000),
                    "Per jam, perlu dikonfirmasi kembali.",
                    "Per hour, subject to confirmation."
                ),

                row(
                    "Kamar mandi",
                    "Bathroom facilities",
                    money(3000),
                    "Per orang, berdasarkan referensi lama.",
                    "Per person, based on historical pricing."
                ),

                row(
                    "Sewa pelampung dan wahana air",
                    "Float rental and water activities",
                    variable,
                    "Ban pelampung, kano dan banana boat.",
                    "Swimming floats, kayaks and banana boat."
                )

            ],

            note: pair(
                "Tarif wahana dan penyewaan fasilitas mengikuti kebijakan pengelola di lokasi.",
                "Activity and rental prices depend on the local operator."
            )

        },


        /* =====================================
           08. AIR TERJUN LUBUK LAW
        ===================================== */

        "lubuk-law": {

            price: free,

            unit: pair(
                "Belum ada retribusi masuk resmi",
                "No official entrance fee reported"
            ),

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    free,
                    "Belum ada pungutan retribusi resmi.",
                    "No official entrance charge reported."
                ),

                row(
                    "Jasa ojek lokal",
                    "Local motorcycle taxi",
                    money(15000),
                    "Opsional, menyesuaikan kesepakatan dan kondisi jalur.",
                    "Optional, depending on agreement and trail conditions."
                )

            ],

            note: pair(
                "Biaya pengantaran lokal dapat berbeda sesuai kesepakatan.",
                "Local transport charges may vary according to the agreement."
            )

        },


        /* =====================================
           09. AIR TERJUN TALANG RABUN
        ===================================== */

        "talang-rabun": {

            price: pair(
                "Gratis / Rp20.000",
                "Free / IDR 20,000"
            ),

            unit: pair(
                "Menyesuaikan kebijakan warga setempat",
                "Subject to local community policies"
            ),

            rows: [

                row(
                    "Tiket masuk tanpa retribusi",
                    "Entrance without official charge",
                    free
                ),

                row(
                    "Alternatif tiket termasuk parkir",
                    "Alternative admission with parking",
                    money(20000)
                ),

                row(
                    "Ojek lokal pulang pergi",
                    "Return motorcycle taxi",
                    money(150000, 200000),
                    "Per orang",
                    "Per person"
                )

            ],

            note: pair(
                "Belum terdapat tarif masuk resmi yang pasti. Biaya mengikuti kebijakan warga setempat.",
                "There is no confirmed official entrance fee. Charges depend on local community policies."
            )

        },


        /* =====================================
           10. AIR TERJUN GUNUNG BETUNG
        ===================================== */

        "air-terjun-betung": {

            price: money(5000),

            unit: pair(
                "Tiket masuk per orang",
                "Entrance fee per person"
            ),

            rows: [

                row(
                    "Tiket masuk dan akses trekking",
                    "Entrance and trekking access",
                    money(5000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor kunjungan biasa",
                    "Motorcycle parking for day visits",
                    money(5000)
                ),

                row(
                    "Parkir motor menginap atau camping",
                    "Overnight motorcycle parking",
                    money(10000)
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    from(10000)
                )

            ],

            note: pair(
                "Biaya parkir menyesuaikan durasi kunjungan.",
                "Parking fees depend on the duration of the visit."
            )

        },


        /* =====================================
           11. AIR TERJUN CIUPANG
        ===================================== */

        "ciupang": {

            price: money(10000),

            unit: pair(
                "Tiket masuk per orang",
                "Entrance fee per person"
            ),

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(10000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir kendaraan",
                    "Vehicle parking",
                    money(5000)
                )

            ],

            note: pair(
                "Tarif dapat berubah sesuai kebijakan pengelola atau warga setempat.",
                "Prices may change according to operator or local community policies."
            )

        },


        /* =====================================
           12. AIR TERJUN TALANG MULYA
        ===================================== */

        "talang-mulya": {

            price: money(10000, 15000),

            unit: pair(
                "Tiket masuk per orang",
                "Entrance fee per person"
            ),

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(10000, 15000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Paket canyoneering",
                    "Canyoneering package",
                    money(275000),
                    "Per orang, biasanya termasuk perlengkapan kegiatan.",
                    "Per person, usually including activity equipment."
                ),

                row(
                    "Parkir atau titip kendaraan",
                    "Vehicle parking or storage",
                    separate
                ),

                row(
                    "Pemandu atau ojek lokal",
                    "Local guide or motorcycle taxi",
                    separate,
                    "Menyesuaikan titik masuk dan kebutuhan pengunjung.",
                    "Depends on the entrance and visitor requirements."
                )

            ],

            note: pair(
                "Biaya tambahan dapat berbeda berdasarkan titik masuk dan paket kegiatan.",
                "Additional fees may vary by entrance and activity package."
            )

        },


        /* =====================================
           13. GUNUNG PESAWARAN
        ===================================== */

        "gunung-pesawaran": {

            price: money(10000, 20000),

            unit: pair(
                "Tiket atau registrasi per orang",
                "Entrance or registration per person"
            ),

            rows: [

                row(
                    "Tiket masuk atau registrasi",
                    "Entrance or registration fee",
                    money(10000, 20000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(5000, 10000),
                    "Per motor",
                    "Per motorcycle"
                )

            ],

            note: pair(
                "Tarif dapat berbeda sesuai jalur pendakian, basecamp dan durasi menginap.",
                "Fees may vary by hiking trail, basecamp and length of stay."
            )

        },


        /* =====================================
           14. PUNCAK NIRWANA
        ===================================== */

        "nirwana": {

            price: from(150000),

            unit: pair(
                "Paket open trip per orang",
                "Open trip package per person"
            ),

            rows: [

                row(
                    "Parkir motor di basecamp",
                    "Basecamp motorcycle parking",
                    money(5000)
                ),

                row(
                    "Registrasi atau SIMAKSI",
                    "Registration or hiking permit",
                    pair(
                        "Belum diketahui",
                        "Not confirmed"
                    ),
                    "Tidak termasuk tarif parkir.",
                    "Not included in parking fees."
                ),

                row(
                    "Open trip · Mepo Basecamp",
                    "Open trip · Basecamp meeting point",
                    from(150000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Open trip · Mepo Bandar Lampung",
                    "Open trip · Bandar Lampung meeting point",
                    money(250000, 300000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Open trip · Mepo Metro",
                    "Open trip · Metro meeting point",
                    money(370000),
                    "Per orang",
                    "Per person"
                )

            ],

            note: pair(
                "Harga paket menyesuaikan titik kumpul atau meeting point. Biaya registrasi pendakian perlu dikonfirmasi.",
                "Package prices depend on the meeting point. Hiking registration fees should be confirmed."
            )

        },


        /* =====================================
           15. GUNUNG RATAI
        ===================================== */

        "ratai": {

            price: money(20000),

            unit: pair(
                "Tiket atau registrasi per orang",
                "Entrance or registration per person"
            ),

            rows: [

                row(
                    "Tiket masuk atau registrasi",
                    "Entrance or registration fee",
                    money(20000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(10000),
                    "Per motor",
                    "Per motorcycle"
                ),

                row(
                    "Jasa pemandu pendakian",
                    "Hiking guide",
                    money(150000),
                    "Per orang untuk sekali pendakian, misalnya jalur Punggung Naga.",
                    "Per person per hike, for example on the Punggung Naga trail."
                )

            ],

            note: pair(
                "Harga registrasi dan jasa pemandu dapat berbeda sesuai jalur atau basecamp.",
                "Registration and guide fees may vary by trail or basecamp."
            )

        },


        /* =====================================
           16. GUNUNG BETUNG
        ===================================== */

        "betung": {

            price: money(5000, 15000),

            unit: pair(
                "Tiket dan registrasi per orang",
                "Entrance and registration per person"
            ),

            rows: [

                row(
                    "Tiket masuk dan SIMAKSI",
                    "Entrance and hiking registration",
                    money(5000, 15000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor harian",
                    "Daily motorcycle parking",
                    money(5000, 10000)
                ),

                row(
                    "Parkir motor menginap",
                    "Overnight motorcycle parking",
                    money(10000, 20000),
                    "Untuk camping atau pendakian.",
                    "For camping or hiking."
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    from(10000)
                )

            ],

            note: pair(
                "Tarif parkir menyesuaikan durasi kunjungan dan aktivitas pendakian.",
                "Parking fees depend on visit duration and hiking activities."
            )

        }

    };


    /* =========================================
       UPDATE DATABASE WEBSITE

       Mengganti tarif lama dengan tarif baru.
       Foto, nama, kategori dan koordinat
       tetap menggunakan data sebelumnya.
    ========================================= */

    data.forEach(destination => {

        const updated = pricing[destination.id];

        if (!updated) return;

        destination.price = updated.price;

        destination.unit = updated.unit;

        destination.priceDetails = updated.rows;

        destination.priceNote = updated.note;

    });


    /* =========================================
       TEMPLATE RINCIAN TARIF

       Tampil otomatis dalam detail destinasi.
       Mendukung bahasa Indonesia dan Inggris.
    ========================================= */

    function createPriceDetails(destination) {

        const details = destination.priceDetails || [];

        if (!details.length) return "";


        return `

            <section class="price-breakdown"
                aria-label="${tr(
                    "Rincian tarif wisata",
                    "Travel price details"
                )}">

                <div class="price-breakdown-heading">

                    <div class="price-heading-icon">

                        <svg viewBox="0 0 24 24"
                            aria-hidden="true">

                            <rect
                                x="3"
                                y="5"
                                width="18"
                                height="14"
                                rx="3">
                            </rect>

                            <path d="M3 10h18M7 15h3"/>

                        </svg>

                    </div>

                    <div>

                        <h3>

                            ${tr(
                                "Rincian tarif wisata",
                                "Travel price details"
                            )}

                        </h3>

                        <small>

                            ${tr(
                                "Estimasi biaya kunjungan",
                                "Estimated visit costs"
                            )}

                        </small>

                    </div>

                </div>


                <dl class="price-list">

                    ${details.map((item, index) => `

                        <div
                            class="price-row"
                            style="--price-delay:${Math.min(index, 8) * 35}ms">

                            <dt class="price-row-label">

                                <span>

                                    ${escapeHTML(
                                        localize(item.label)
                                    )}

                                </span>

                                ${localize(item.note) ? `

                                    <small>

                                        ${escapeHTML(
                                            localize(item.note)
                                        )}

                                    </small>

                                ` : ""}

                            </dt>

                            <dd class="price-row-value">

                                ${escapeHTML(
                                    localize(item.price)
                                )}

                            </dd>

                        </div>

                    `).join("")}

                </dl>


                ${destination.priceNote ? `

                    <div class="price-extra-note">

                        <svg viewBox="0 0 24 24"
                            aria-hidden="true">

                            <circle
                                cx="12"
                                cy="12"
                                r="9">
                            </circle>

                            <path d="M12 11v5"/>

                            <path d="M12 7.5h.01"/>

                        </svg>

                        <p>

                            ${escapeHTML(
                                localize(destination.priceNote)
                            )}

                        </p>

                    </div>

                ` : ""}

            </section>

        `;

    }


    /* =========================================
       UPDATE MODAL DETAIL

       Mempertahankan foto, nama, tarif utama,
       dan tombol Maps dari kode sebelumnya.
    ========================================= */

    const originalOpenDetail = openDetail;


    openDetail = function (id) {

        const destination = findDestination(id);

        if (!destination) return;


        /* Jalankan detail wisata sebelumnya */

        originalOpenDetail(id);


        /* Tambahkan rincian harga */

        const ticketBox = document.querySelector(
            "#detailBody .ticket-box"
        );

        if (!ticketBox) return;


        /* Mencegah rincian tampil dua kali */

        document.querySelector(
            "#detailBody .price-breakdown"
        )?.remove();


        ticketBox.insertAdjacentHTML(

            "afterend",

            createPriceDetails(destination)

        );


        /* Pastikan tombol Maps berada di bawah */

        const detailActions = document.querySelector(
            "#detailBody .detail-actions"
        );

        if (detailActions) {

            detailActions.classList.add(
                "price-detail-actions"
            );

        }

    };


    /* =========================================
       REFRESH DESTINATION CARDS
    ========================================= */

    renderDestinations(false);


    /* =========================================
       REFRESH HARGA PADA PETA
    ========================================= */

    updateMapSelection();


    console.log(
        "PESONA — Rincian harga 16 destinasi berhasil diperbarui."
    );

})();

/* =====================================================
   PESONA — FINAL BASIC TICKET & PARKING PRICES
   Hanya tiket masuk, registrasi dan parkir.
===================================================== */

(() => {

    "use strict";

    /* =========================================
       FORMAT HARGA MULTIBAHASA
    ========================================= */

    const pair = (id, en) => [id, en];

    const idFormat = new Intl.NumberFormat("id-ID");

    const enFormat = new Intl.NumberFormat("en-US");

    function money(min, max = min) {

        if (min === max) {

            return pair(
                `Rp${idFormat.format(min)}`,
                `IDR ${enFormat.format(min)}`
            );

        }

        return pair(
            `Rp${idFormat.format(min)}–${idFormat.format(max)}`,
            `IDR ${enFormat.format(min)}–${enFormat.format(max)}`
        );

    }

    function from(value) {

        return pair(
            `Mulai Rp${idFormat.format(value)}`,
            `From IDR ${enFormat.format(value)}`
        );

    }

    const free = pair("Gratis", "Free");

    const unknown = pair(
        "Belum tersedia",
        "Not available"
    );

    const perPerson = pair(
        "Tiket masuk per orang",
        "Entrance fee per person"
    );

    const perVehicle = pair(
        "Tarif masuk kendaraan",
        "Vehicle admission fee"
    );

    const registration = pair(
        "Registrasi pendakian per orang",
        "Hiking registration per person"
    );

    function row(
        id,
        en,
        price,
        noteID = "",
        noteEN = ""
    ) {

        return {
            label: pair(id, en),
            price: price,
            note: pair(noteID, noteEN)
        };

    }


    /* =========================================
       DATABASE TARIF DASAR 16 DESTINASI
    ========================================= */

    const basicPrices = {

        /* =====================================
           01. PULAU PAHAWANG
        ===================================== */

        "pahawang": {

            price: unknown,

            unit: pair(
                "Tarif tiket masuk belum diketahui",
                "Entrance fee not confirmed"
            ),

            rows: [],

            note: null

        },


        /* =====================================
           02. PULAU KELAGIAN
        ===================================== */

        "kelagian": {

            price: unknown,

            unit: pair(
                "Tarif tiket masuk tersendiri belum diketahui",
                "Separate entrance fee not confirmed"
            ),

            rows: [],

            note: null

        },


        /* =====================================
           03. PULAU LEGUNDI
        ===================================== */

        "legundi": {

            price: free,

            unit: pair(
                "Tiket masuk pulau",
                "Island entrance fee"
            ),

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    free
                )

            ],

            note: pair(
                "Menyesuaikan kebijakan atau kontribusi warga setempat apabila ada. Transportasi tidak termasuk.",
                "Subject to local policies or contributions, if applicable. Transport is not included."
            )

        },


        /* =====================================
           04. PANTAI SARI RINGGUNG
        ===================================== */

        "sari-ringgung": {

            price: money(20000, 25000),

            unit: perPerson,

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(20000, 25000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Tarif kendaraan motor",
                    "Motorcycle fee",
                    money(5000),
                    "Skema masuk atau parkir dapat berbeda.",
                    "Admission or parking arrangements may vary."
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    money(10000)
                ),

                row(
                    "Minibus / bus pariwisata",
                    "Minibus / tour bus",
                    money(200000, 400000)
                )

            ],

            note: pair(
                "Tarif kendaraan dapat berbeda sesuai kebijakan pengelola.",
                "Vehicle fees may vary depending on the operator."
            )

        },


        /* =====================================
           05. PANTAI MUTUN
        ===================================== */

        "mutun": {

            price: money(25000, 30000),

            unit: perPerson,

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(25000, 30000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(10000)
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    money(30000)
                ),

                row(
                    "Parkir bus kecil",
                    "Small bus parking",
                    money(75000)
                ),

                row(
                    "Parkir bus besar",
                    "Large bus parking",
                    money(100000)
                ),

                row(
                    "Bilas",
                    "Rinse facilities",
                    money(3000),
                    "Per orang, jika digunakan",
                    "Per person, if used"
                )

            ],

            note: pair(
                "Tarif dapat berbeda pada musim liburan dan area pengelolaan pantai.",
                "Fees may vary during holidays and between beach operators."
            )

        },


        /* =====================================
           06. PANTAI KETAPANG
        ===================================== */

        "ketapang": {

            price: from(30000),

            unit: perVehicle,

            rows: [

                row(
                    "Tiket kendaraan motor",
                    "Motorcycle admission",
                    money(30000),
                    "Per kendaraan",
                    "Per vehicle"
                ),

                row(
                    "Tiket kendaraan mobil",
                    "Car admission",
                    money(50000, 60000),
                    "Per kendaraan",
                    "Per vehicle"
                )

            ],

            note: pair(
                "Tarif dapat berbeda berdasarkan waktu kunjungan.",
                "Fees may vary depending on the time of visit."
            )

        },


        /* =====================================
           07. PANTAI KLARA
        ===================================== */

        "klara": {

            price: from(25000),

            unit: perVehicle,

            rows: [

                row(
                    "Tiket kendaraan motor",
                    "Motorcycle admission",
                    money(25000)
                ),

                row(
                    "Tiket kendaraan mobil",
                    "Car admission",
                    money(50000)
                )

            ],

            note: null

        },


        /* =====================================
           08. AIR TERJUN LUBUK LAW
        ===================================== */

        "lubuk-law": {

            price: free,

            unit: pair(
                "Belum ada retribusi masuk resmi",
                "No official entrance fee reported"
            ),

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    free
                )

            ],

            note: null

        },


        /* =====================================
           09. AIR TERJUN TALANG RABUN
        ===================================== */

        "talang-rabun": {

            price: pair(
                "Gratis / Rp20.000",
                "Free / IDR 20,000"
            ),

            unit: pair(
                "Menyesuaikan kebijakan setempat",
                "Subject to local policies"
            ),

            rows: [

                row(
                    "Tiket masuk tanpa retribusi",
                    "Entrance without official charge",
                    free
                ),

                row(
                    "Alternatif tiket termasuk parkir",
                    "Alternative admission with parking",
                    money(20000)
                )

            ],

            note: pair(
                "Belum ada tarif resmi yang pasti. Biaya mengikuti kebijakan warga setempat.",
                "No confirmed official fee. Charges depend on local community policies."
            )

        },


        /* =====================================
           10. AIR TERJUN GUNUNG BETUNG
        ===================================== */

        "air-terjun-betung": {

            price: money(5000),

            unit: perPerson,

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(5000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(5000)
                ),

                row(
                    "Parkir motor menginap",
                    "Overnight motorcycle parking",
                    money(10000)
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    from(10000)
                )

            ],

            note: null

        },


        /* =====================================
           11. AIR TERJUN CIUPANG
        ===================================== */

        "ciupang": {

            price: money(10000),

            unit: perPerson,

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(10000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir kendaraan",
                    "Vehicle parking",
                    money(5000)
                )

            ],

            note: null

        },


        /* =====================================
           12. AIR TERJUN TALANG MULYA
        ===================================== */

        "talang-mulya": {

            price: money(10000, 15000),

            unit: perPerson,

            rows: [

                row(
                    "Tiket masuk",
                    "Entrance fee",
                    money(10000, 15000),
                    "Per orang",
                    "Per person"
                )

            ],

            note: null

        },


        /* =====================================
           13. GUNUNG PESAWARAN
        ===================================== */

        "gunung-pesawaran": {

            price: money(10000, 20000),

            unit: registration,

            rows: [

                row(
                    "Tiket masuk / registrasi",
                    "Entrance / registration fee",
                    money(10000, 20000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(5000, 10000)
                )

            ],

            note: pair(
                "Tarif dapat berbeda sesuai jalur pendakian dan basecamp.",
                "Fees may vary by hiking trail and basecamp."
            )

        },


        /* =====================================
           14. PUNCAK NIRWANA
        ===================================== */

        "nirwana": {

            price: money(5000),

            unit: pair(
                "Parkir motor · Registrasi belum termasuk",
                "Motorcycle parking · Registration not included"
            ),

            rows: [

                row(
                    "Parkir motor di basecamp",
                    "Basecamp motorcycle parking",
                    money(5000)
                ),

                row(
                    "Registrasi pendakian",
                    "Hiking registration",
                    unknown
                )

            ],

            note: null

        },


        /* =====================================
           15. GUNUNG RATAI
        ===================================== */

        "ratai": {

            price: money(20000),

            unit: registration,

            rows: [

                row(
                    "Tiket masuk / registrasi",
                    "Entrance / registration fee",
                    money(20000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor",
                    "Motorcycle parking",
                    money(10000)
                )

            ],

            note: pair(
                "Tarif dapat berbeda sesuai jalur pendakian.",
                "Fees may vary by hiking trail."
            )

        },


        /* =====================================
           16. GUNUNG BETUNG
        ===================================== */

        "betung": {

            price: money(5000, 15000),

            unit: registration,

            rows: [

                row(
                    "Tiket masuk / SIMAKSI",
                    "Entrance / hiking permit",
                    money(5000, 15000),
                    "Per orang",
                    "Per person"
                ),

                row(
                    "Parkir motor harian",
                    "Daily motorcycle parking",
                    money(5000, 10000)
                ),

                row(
                    "Parkir motor menginap",
                    "Overnight motorcycle parking",
                    money(10000, 20000)
                ),

                row(
                    "Parkir mobil",
                    "Car parking",
                    from(10000)
                )

            ],

            note: null

        }

    };


    /* =========================================
       PERBARUI DATA DESTINASI

       Menghapus seluruh rincian paket dan jasa
       dari pembaruan harga sebelumnya.
    ========================================= */

    data.forEach(destination => {

        const updated = basicPrices[destination.id];

        if (!updated) return;

        destination.price = updated.price;

        destination.unit = updated.unit;

        destination.priceDetails = updated.rows;

        destination.priceNote = updated.note;

    });


    /* =========================================
       PERBARUI TEKS TARIF
    ========================================= */

    dictionary.price = pair(
        "Tarif kunjungan",
        "Admission costs"
    );

    dictionary.priceNote = pair(
        "Tarif bersifat referensi dan dapat berubah sewaktu-waktu.",
        "Reference prices are subject to change."
    );


    /* =========================================
       REFRESH WEBSITE
    ========================================= */

    renderDestinations(false);

    updateMapSelection();

    if (detail.open && currentDetail) {

        openDetail(currentDetail);

    }

    console.log(
        "PESONA — Tarif dasar wisata berhasil diperbarui."
    );

})();

/* =========================================
   PESONA — KOREKSI TARIF KUNJUNGAN
========================================= */

(() => {

    const correctedPrices = {

        "pahawang": {

            price: [
                "Rp120.000–156.000",
                "IDR 120,000–156,000"
            ],

            unit: [
                "Estimasi paket kunjungan per orang",
                "Estimated tour package per person"
            ],

            priceDetails: [],

            priceNote: null

        },

        "kelagian": {

            price: [
                "Rp35.000",
                "IDR 35,000"
            ],

            unit: [
                "Tiket masuk dan kapal lokal per orang",
                "Entrance and local boat per person"
            ],

            priceDetails: [],

            priceNote: null

        },

        "legundi": {

            price: [
                "Gratis",
                "Free"
            ],

            unit: [
                "Tiket masuk pulau, belum termasuk kapal",
                "Island entrance, boat not included"
            ],

            priceDetails: [],

            priceNote: null

        },

        "nirwana": {

            price: [
                "Rp5.000",
                "IDR 5,000"
            ],

            unit: [
                "Parkir motor, belum termasuk registrasi",
                "Motorcycle parking, registration not included"
            ],

            priceDetails: [],

            priceNote: null

        }

    };


    /* PERBARUI TARIF DESTINASI */

    data.forEach(destination => {

        const updated =
            correctedPrices[destination.id];

        if (updated) {

            Object.assign(destination, updated);

        }

    });


    /* PERBARUI JUDUL INFORMASI TARIF */

    dictionary.price = [
        "Tarif kunjungan",
        "Visit costs"
    ];

    dictionary.priceNote = [
        "Tarif dapat berubah sesuai kebijakan pengelola.",
        "Prices may change depending on local policies."
    ];


    /* PERBARUI TAMPILAN WEBSITE */

    renderDestinations(false);

    updateMapSelection();

    if (detail.open && currentDetail) {

        openDetail(currentDetail);

    }


    console.log(
        "PESONA — Koreksi tarif berhasil diterapkan."
    );

})();

/* =========================================
   PESONA — REMOVE EXPERIENCE SECTION
========================================= */

document.querySelector(".experience-section")?.remove();

/* =========================================
   PESONA — UPDATE NAMA GUNUNG NIRWANA
========================================= */

(() => {

    const nirwana = data.find(d => d.id === "nirwana");

    if (nirwana) {

        nirwana.name = "Gunung Nirwana";
        nirwana.short = "Gunung Nirwana";

    }

    // Perbarui tampilan destinasi
    renderDestinations(false);

    // Perbarui daftar lokasi pada peta
    renderMapList();

    // Perbarui informasi peta
    updateMapSelection();

    // Perbarui penanda jika peta sudah dimuat
    if (map && mapReady) {
        createMarkers();
        updateMapSelection();
    }

})();