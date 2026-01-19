const barbers = {
  mahmoud: {
    name: "محمود حوكا",
    about: "خبرة أكتر من 10 سنين في قصات Fade والمودرن.",
    image: "img/mahmoud.jpg",
    whatsapp: "201234567890",
    services: ["Fade احترافي", "ستايل مودرن", "استشارة ستايل", "عناية شعر"],
    gallery: ["img/ph3.jpeg","img/ph2.jpeg","img/ph5.jpeg"],
    reviews: [
      {name:"أحمد", rate:5, comment:"أفضل حلاق في مصر 🔥"},
      {name:"محمد", rate:5, comment:"دقة واحترافية عالية"}
    ]
  },
  basem: {
    name: "باسم الجمل",
    about: "خبير في رسم الذقن والعناية بالبشرة.",
    image: "img/basem.jpeg",
    whatsapp: "201111111111",
    services:["حلاقة ذقن ملكي","تنظيف بشرة","حمام كريم"],
    gallery:["img/beard1.jpg","img/beard2.jpg"],
    reviews:[{name:"سعيد", rate:5, comment:"ذقن مثالية 👌"}]
  },
  yassin: {
    name: "ياسين مصطفى",
    about: "خبير كيراتين وبروتين وعناية بالشعر.",
    image: "img/parper1.jpeg",
    whatsapp: "201222222222",
    services:["كيراتين","بروتين","قص شعر مودرن"],
    gallery:["img/keratin1.jpg","img/keratin2.jpg"],
    reviews:[{name:"منى", rate:5, comment:"شعري أصبح رائع"}]
  },
  mahmoudS: {
    name: "محمود سعيد",
    about: "أخصائي عناية بالبشرة، خبرة طويلة في العناية الشخصية.",
    image: "img/barber2.jpeg",
    whatsapp: "201333333333",
    services:["تنظيف بشرة","ماسكات","حمام كريم"],
    gallery:["img/skincare1.jpg","img/skincare2.jpg"],
    reviews:[{name:"ليلى", rate:5, comment:"خدمة ممتازة ونظافة تامة"}]
  }
};
// جلب الـ ID من الرابط
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const barber = barbers[id];

if(!barber){
    alert("الحلاق غير موجود!");
}

// عرض الاسم والصورة والتفاصيل
document.getElementById("barberName").innerText = barber.name;
document.getElementById("barberImg").src = barber.image;
document.getElementById("barberAbout").innerText = barber.about;
document.getElementById("whatsappBtn").href = "https://wa.me/" + barber.whatsapp;

// عرض الخدمات
const servicesList = document.getElementById("servicesList");
barber.services.forEach(service => {
    const div = document.createElement("div");
    div.innerText = service;
    servicesList.appendChild(div);
});

// عرض الجاليري
const gallery = document.getElementById("gallery");
barber.gallery.forEach(img => {
    const image = document.createElement("img");
    image.src = img;
    gallery.appendChild(image);

    image.addEventListener("click", () => {
        document.getElementById("lightbox").classList.add("active");
        document.querySelector(".lightbox img").src = img;
    });
});

// إغلاق اللايت بوكس
document.querySelector(".lightbox .close").addEventListener("click", () => {
    document.getElementById("lightbox").classList.remove("active");
});
document.getElementById("lightbox").addEventListener("click", e => {
    if(e.target === document.getElementById("lightbox")) document.getElementById("lightbox").classList.remove("active");
});

// عرض التقييمات
const reviewsContainer = document.getElementById("reviews");
barber.reviews.forEach(r => {
    const card = document.createElement("div");
    card.classList.add("review-card");
    card.innerHTML = `<div class="stars">${'★'.repeat(r.rate)}</div>
                      <p><strong>${r.name}</strong>: ${r.comment}</p>`;
    reviewsContainer.appendChild(card);
});
