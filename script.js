// Proje dizisi
const projeListesi = [
    {
        baslik: "Yemek Tarifi Sitesi",
        aciklama: "Kullanıcıların yemek tariflerini ekleyip paylaşabildiği modern bir web uygulaması.",
        gorsel: "https://www.ajans4.com/wp-content/uploads/2020/02/yemek-tarifi-perisi-web-site-tasarimi-1.jpg",
        kategori: "web"
    },
    {
        baslik: "Mobil Notlar",
        aciklama: "Kısa notlar alıp düzenleyebileceğin pratik bir mobil uygulama.",
        gorsel: "https://www.turk.net/blog/wp-content/uploads/android-ve-iphone-en-iyi-10-not-alma-uygulamasi.jpg",
        kategori: "mobil"
    },
    {
        baslik: "Film Arşivi",
        aciklama: "Favori filmlerini listeleyip puanlayabileceğin bir web uygulaması.",
        gorsel: "https://www.donanimhaber.com/images/images/haber/167909/src/en-iyi-film-indirme-siteleri167909_12.jpg",
        kategori: "web"
    },
    {
        baslik: "Alışveriş Takip",
        aciklama: "Alışveriş listelerini kolayca yönetebileceğin mobil uygulama.",
        gorsel: "https://cdn.shopify.com/app-store/listing_images/28a073435b1eb3e6dc7c6aed690ec0a9/promotional_image/CP6Jpr6Oj44DEAE=.png?height=720&width=1280",
        kategori: "mobil"
    },
    {
        baslik: "Kişisel Blog",
        aciklama: "Kendi yazılarını paylaşabileceğin sade ve şık bir blog sitesi.",
        gorsel: "https://weblogstudyo.com/wp-content/uploads/pr01-A.jpg",
        kategori: "web"
    }
];

// DOM elemanları
const projeKartlar = document.getElementById("projeKartlar");
const filtreButonlar = document.querySelectorAll(".filtre-buton");
const temaButon = document.getElementById("temaButon");
const body = document.body;

// Proje kartlarını ekrana bas
function projeleriGoster(liste) {
    projeKartlar.innerHTML = "";
    liste.forEach(function(proje) {
        const kart = document.createElement("div");
        kart.className = "proje-kart";
        kart.innerHTML = `
            <img src="${proje.gorsel}" alt="${proje.baslik}" class="proje-gorsel">
            <div class="proje-icerik">
                <div class="proje-baslik">${proje.baslik}</div>
                <div class="proje-aciklama">${proje.aciklama}</div>
                <div class="proje-kategori">Kategori: ${proje.kategori}</div>
            </div>
        `;
        projeKartlar.appendChild(kart);
    });
}

// Filtreleme
filtreButonlar.forEach(function(buton) {
    buton.addEventListener("click", function() {
        filtreButonlar.forEach(b => b.classList.remove("aktif"));
        buton.classList.add("aktif");
        const kategori = buton.getAttribute("data-kategori");
        let filtrelenmisProjeler = [];
        if (kategori === "tum") {
            filtrelenmisProjeler = projeListesi;
        } else {
            filtrelenmisProjeler = projeListesi.filter(function(proje) {
                return proje.kategori === kategori;
            });
        }
        projeleriGoster(filtrelenmisProjeler);
    });
});

// İlk yüklemede tüm projeleri göster
projeleriGoster(projeListesi);

// Dark/Light mode
temaButon.addEventListener("click", function() {
    body.classList.toggle("dark");
    if (body.classList.contains("dark")) {
        temaButon.textContent = "☀️";
    } else {
        temaButon.textContent = "🌙";
    }
});

// Typewriter efekti
const typewriterYazi = "Merhaba, ben Ogrenci!";
const typewriterHedef = document.getElementById("typewriter");
let typewriterIndex = 0;
function typewriterEfekt() {
    if (typewriterIndex < typewriterYazi.length) {
        typewriterHedef.textContent += typewriterYazi.charAt(typewriterIndex);
        typewriterIndex++;
        setTimeout(typewriterEfekt, 80);
    }
}
typewriterEfekt();

// Skill bar animasyonu

window.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll('.skill-bar-ic').forEach(function(bar) {
        bar.style.width = '0';
        setTimeout(function() {
            bar.style.transition = 'width 1.2s cubic-bezier(.4,2,.6,1)';
            bar.style.width = bar.getAttribute('data-yuzde') + '%';
        }, 200);
    });
});
window.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll('.skill-bar-ic').forEach(function(bar) {
        bar.style.width = '0';
        setTimeout(function() {
            bar.style.width = bar.getAttribute('data-yuzde') + '%';
        }, 300);
    });
});