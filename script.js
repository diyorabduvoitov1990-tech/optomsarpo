// Yordamchi funksiya: har bir mahsulotga 3 tadan namuna rasm yasab beradi.
// O'z rasmlaringizni qo'yish uchun images massiviga ["rasm1.jpg", "rasm2.jpg", "rasm3.jpg"] yozasiz.
function createGalleryItem(seedPrefix, title, desc) {
    return {
        img: `https://picsum.photos/seed/${seedPrefix}/800/800`,
        images: [
            `https://picsum.photos/seed/${seedPrefix}/800/800`,
            `https://picsum.photos/seed/${seedPrefix}b/800/800`,
            `https://picsum.photos/seed/${seedPrefix}c/800/800`
        ],
        title,
        desc
    };
}

const catalogData = {
    choyshablar: [
        {
    img: "rasmlar/bed1.jpg",
    images: [
        "rasmlar/bed1.jpg",
        "rasmlar/bed2.jpg",
        "rasmlar/bed3.jpg"
    ],
    title: "Satin Klassik (Oq)",
    desc: "2 kishilik • 100% paxta"
},

{
    img: "rasmlar/byaz1.jpg",
    images: [
        "rasmlar/byaz1.jpg",
        "rasmlar/byaz2.jpg",
        "rasmlar/byaz3.jpg"
    ],
    title: "Byaz Gulli",
    desc: "2 kishilik • Kundalik"
},
{
    img: "rasmlar/ranfors1.jpg",
    images: [
        "rasmlar/ranfors1.jpg",
        "rasmlar/ranfors2.jpg",
        "rasmlar/ranfors3.jpg"
    ],
    title: "Ranfors Pastel",
    desc: "1.5 / 2 kishilik • Yumshoq"
},
        createGalleryItem("bed5", "Jakard Lyuks (Krem)", "To'y va mehmonxona"),
        createGalleryItem("bed6", "Bolalar To'plami", "1.5 kishilik • Hipoallergen"),
        createGalleryItem("bed7", "Stripe Satin (Oq)", "Chiziqli • Zamonaviy"),
        createGalleryItem("bed8", "Poplin Bej", "2 kishilik • Sifatli mato"),
        createGalleryItem("bed9", "Satin Kulrang", "Evro o'lcham • Minimal"),
        createGalleryItem("bed10", "Gulli Ranfors", "Turkiya matosi"),
        createGalleryItem("bed11", "Satin Zumrad", "Evro o'lcham • Yaltiroq"),
        createGalleryItem("bed12", "Satin Pudra", "2 kishilik • Nafis rang"),
        createGalleryItem("bed13", "Byaz Geometriya", "1.5 kishilik • Zamonaviy"),
        createGalleryItem("bed14", "Jakard Oltin Naqsh", "Kelinsalom to'plami"),
        createGalleryItem("bed15", "Satin To'q Ko'k", "Evro o'lcham • Premium"),
        createGalleryItem("bed16", "Flanel Issiq Choyshab", "Qishki • 100% paxta"),
        createGalleryItem("bed17", "Rezinkali Prostinya", "160×200 / 180×200 sm"),
        createGalleryItem("bed18", "Satin Antrasit", "2 kishilik • Yig'ilgan"),
        createGalleryItem("bed19", "Tencel Ipaksimon", "Evro o'lcham • Salqin mato"),
        createGalleryItem("bed20", "Ranfors Moviy", "2 kishilik • Kundalik"),
        createGalleryItem("bed21", "Byaz Chiziqli (Kulrang)", "1.5 kishilik • Mustahkam"),
        createGalleryItem("bed22", "Satin Shokolad", "Evro o'lcham • 100% paxta"),
        createGalleryItem("bed23", "Jakard Kumush", "Sovg'abop quti • Premium"),
        createGalleryItem("bed24", "Poplin Oq-Gulli", "2 kishilik • Yumshoq"),
        createGalleryItem("bed25", "Satin Zaytun", "Evro o'lcham • Yangi kolleksiya")
    ],
    dasturxonlar: [
        createGalleryItem("table1", "Bayramona Jakard", "12 kishilik • Yoyilgan"),
        createGalleryItem("table2", "Bayramona (Yig'ilgan)", "Salfetkalar bilan"),
        createGalleryItem("table3", "Suv o'tkazmaydigan", "6–8 kishilik • Kundalik"),
        createGalleryItem("table4", "Krujevali Bej", "To'rtburchak • Nafis"),
        createGalleryItem("table5", "Dumaloq Stol Uchun", "Klassik naqsh • Qalin"),
        createGalleryItem("table6", "Oshxona Raner", "Zamonaviy minimal"),
        createGalleryItem("table7", "Zardozli Lyuks", "Mehmon uchun • 12 kishi"),
        createGalleryItem("table8", "To'rli Oq Dasturxon", "8 kishilik • Sifatli"),
        createGalleryItem("table9", "Zig'ir (Len) Bej", "Tabiiy mato • 8 kishilik"),
        createGalleryItem("table10", "Gipyurli Krem", "12 kishilik • To'y uchun"),
        createGalleryItem("table11", "Teflon Dog' Yuqmaydigan", "6 kishilik • Amaliy"),
        createGalleryItem("table12", "Kvadrat Dasturxon", "4–6 kishilik • Gulli"),
        createGalleryItem("table13", "Marmar Naqshli", "8 kishilik • Zamonaviy"),
        createGalleryItem("table14", "Turkiya Jakard (Kulrang)", "12 kishilik • 12 salfetka"),
        createGalleryItem("table15", "Qishki Qalin Dasturxon", "Baxmal hoshiyali"),
        createGalleryItem("table16", "Ovallik Stol Uchun", "Naqshli • Oq-kumush"),
        createGalleryItem("table17", "Baxmal Qizil", "Bayramona • 12 kishilik"),
        createGalleryItem("table18", "Satin Oltin Naqsh", "8 kishilik • Yaltiroq"),
        createGalleryItem("table19", "Shishasimon Kleenka", "Shaffof • Himoya qoplama"),
        createGalleryItem("table20", "Kundalik Paxta (Bej)", "6 kishilik • Yuvishga qulay"),
        createGalleryItem("table21", "Gulli Raner (Yashil)", "Stol markazi uchun"),
        createGalleryItem("table22", "Jakard Shampan", "12 kishilik • Sovg'abop"),
        createGalleryItem("table23", "Milliy Naqshli", "Atlas bezakli • 8 kishilik"),
        createGalleryItem("table24", "Teflon Kulrang", "8 kishilik • Suv o'tkazmaydi"),
        createGalleryItem("table25", "Krem Krujeva To'plam", "Dasturxon + 8 salfetka")
    ],
    sochiqlar: [
        createGalleryItem("towel1", "Turkiya Maxra (Vanna)", "70×140 sm • Qalin"),
        createGalleryItem("towel2", "Yuz Sochiqlari", "50×90 sm • 3 dona"),
        createGalleryItem("towel3", "Oshxona To'plami", "Vaflili mato • 4 rang"),
        createGalleryItem("towel4", "Sovg'abop Quti", "Yuz + Vanna sochig'i"),
        createGalleryItem("towel5", "Bambuk Sochiq", "Juda yumshoq • 70×140"),
        createGalleryItem("towel6", "Vanna Xalati To'plami", "Ayollar va erkaklar"),
        createGalleryItem("towel7", "Vanna Gilamchasi", "50×70 sm • Maxra"),
        createGalleryItem("towel8", "Bolalar Sochig'i", "Kapyushonli • Yumshoq"),
        createGalleryItem("towel9", "Mehmonxona Oq Maxra", "70×140 sm • 550 gr/m²"),
        createGalleryItem("towel10", "Qo'l Sochig'i (Kichik)", "30×50 sm • 6 dona"),
        createGalleryItem("towel11", "Bambuk Yuz Sochig'i", "50×90 sm • Pastel"),
        createGalleryItem("towel12", "Sauna To'plami", "Kilt + Sochiq + Chichqoq"),
        createGalleryItem("towel13", "Velur Sochiq (Bej)", "70×140 sm • Yaltiroq"),
        createGalleryItem("towel14", "Oshxona Maxra", "30×50 sm • Naqshli"),
        createGalleryItem("towel15", "Bambuk To'plam (4 dona)", "Sovg'abop qutida"),
        createGalleryItem("towel16", "Maxra Vanna (Kulrang)", "70×140 sm • 100% paxta"),
        createGalleryItem("towel17", "Maxra Vanna (Ko'k)", "70×140 sm • Qalin"),
        createGalleryItem("towel18", "Oshxona Vafli (Oq)", "40×60 sm • 3 dona"),
        createGalleryItem("towel19", "Plyaj Sochig'i", "100×180 sm • Yengil"),
        createGalleryItem("towel20", "Mikrofibra Sport", "Tez quriydi • 50×100"),
        createGalleryItem("towel21", "Yuz Sochig'i (Pudra)", "50×90 sm • Turkiya"),
        createGalleryItem("towel22", "Katta Vanna Sochig'i", "100×150 sm • Lyuks"),
        createGalleryItem("towel23", "Oshxona Gulli To'plam", "3 dona • Hoshiyali"),
        createGalleryItem("towel24", "Vanna Sochig'i (Zaytun)", "70×140 sm • Yumshoq"),
        createGalleryItem("towel25", "Oilaviy To'plam (6 dona)", "Turli o'lchamlar • Bej")
    ],
    yostiqlar: [
        createGalleryItem("pillow1", "Satin Yostiq Jildlari", "50×70 sm • 2 dona"),
        createGalleryItem("pillow2", "Dekorativ Yostiqlar", "45×45 sm • Mehmonxona"),
        createGalleryItem("pillow3", "Yumshoq Pled (Kulrang)", "200×220 sm • Issiq"),
        createGalleryItem("pillow4", "Pokrival To'plami", "240×260 sm • 2 jild"),
        createGalleryItem("pillow5", "Ortopedik Yostiq", "50×70 sm • Qulay"),
        createGalleryItem("pillow6", "Yozgi Adyol (Pique)", "200×220 sm • Yengil"),
        createGalleryItem("pillow7", "Bambuk Yostiq", "50×70 sm • Hipoallergen"),
        createGalleryItem("pillow8", "Jakard Pokrival (Krem)", "260×260 sm • Evro"),
        createGalleryItem("pillow9", "Velsoft Pled (Pudra)", "200×230 sm • Juda yumshoq"),
        createGalleryItem("pillow10", "Kvadrat Yostiq Jildi", "70×70 sm • 2 dona"),
        createGalleryItem("pillow11", "Qishki Adyol (Odeyalo)", "200×220 sm • Qalin"),
        createGalleryItem("pillow12", "Divan Qoplamasi", "3 qismli • Sirpanmaydi"),
        createGalleryItem("pillow13", "Pux Yostiq (Parli)", "50×70 sm • Klassik"),
        createGalleryItem("pillow14", "Pled (Karamel Rang)", "180×200 sm • Yumshoq"),
        createGalleryItem("pillow15", "Pokrival (Kulrang Naqsh)", "240×260 sm • 2 jild"),
        createGalleryItem("pillow16", "Yozgi Adyol (Moviy)", "150×200 sm • 1.5 kishilik"),
        createGalleryItem("pillow17", "Satin Jild (Shampan)", "50×70 sm • 2 dona"),
        createGalleryItem("pillow18", "Baxmal Dekor Yostiq", "45×45 sm • To'q yashil"),
        createGalleryItem("pillow19", "Trikotaj Pled", "200×220 sm • Yozgi"),
        createGalleryItem("pillow20", "Yostiq Himoya Jildi", "Suv o'tkazmaydi • 50×70"),
        createGalleryItem("pillow21", "Bolalar Pledi", "100×140 sm • Yumshoq"),
        createGalleryItem("pillow22", "Krem Adyol (Odeyalo)", "220×240 sm • Evro"),
        createGalleryItem("pillow23", "Bambuk Pokrival", "240×260 sm • Yengil"),
        createGalleryItem("pillow24", "Pled (To'q Ko'k)", "200×220 sm • Qalin"),
        createGalleryItem("pillow25", "Memory Foam Yostiq", "Ortopedik • Bo'yin uchun")
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const lightboxThumbs = document.getElementById('lightboxThumbs');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentImages = [];
    let currentIndex = 0;

    function updateLightboxImage() {
        lightboxImg.src = currentImages[currentIndex];
        lightboxCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;

        const thumbEls = lightboxThumbs.querySelectorAll('img');
        thumbEls.forEach((el, idx) => {
            el.classList.toggle('active', idx === currentIndex);
        });
    }

    function openLightbox(item) {
        currentImages = (item.images && item.images.length > 0) ? item.images : [item.img];
        currentIndex = 0;

        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.desc;

        // Kichik rasmlarni (thumbnail) yasash
        lightboxThumbs.innerHTML = '';
        currentImages.forEach((src, idx) => {
            const thumb = document.createElement('img');
            thumb.src = src;
            thumb.alt = `${item.title} - ${idx + 1}`;
            thumb.addEventListener('click', () => {
                currentIndex = idx;
                updateLightboxImage();
            });
            lightboxThumbs.appendChild(thumb);
        });

        // Agar bitta rasm bo'lsa, strelkalarni yashirish
        const showNav = currentImages.length > 1;
        prevBtn.style.display = showNav ? 'flex' : 'none';
        nextBtn.style.display = showNav ? 'flex' : 'none';
        lightboxThumbs.style.display = showNav ? 'flex' : 'none';

        updateLightboxImage();
        lightbox.style.display = 'flex';
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % currentImages.length;
        updateLightboxImage();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        updateLightboxImage();
    }

    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);
    closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Klaviatura strelkalari (kompyuter uchun)
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display !== 'flex') return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });

    // Telefonda barmoq bilan surish (Swipe)
    let touchStartX = 0;
    lightboxImg.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightboxImg.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 40) {
            if (diff < 0) showNext();
            else showPrev();
        }
    }, { passive: true });

    // Barcha mahsulot kartalarini chiqarish
    Object.keys(catalogData).forEach(category => {
        const grid = document.getElementById(`grid-${category}`);
        if (!grid) return;

        catalogData[category].forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="img-box">
                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                </div>
                <div class="card-body">
                    <h3>${item.title}</h3>
                    <p>${item.desc}</p>
                </div>
            `;
            card.addEventListener('click', () => openLightbox(item));
            grid.appendChild(card);
        });
    });
});