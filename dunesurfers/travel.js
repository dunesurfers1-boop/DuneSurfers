const packages = {
    Standard: {
        name: 'Standard Adventure',
        price: 1000,
        duration: '3 days'
    },
    Exclusive: {
        name: 'Exclusive Experience',
        price: 2999,
        duration: '5 days'
    },
    VIP: {
        name: 'VIP Journey',
        price: 7999,
        duration: '7 days'
    }
};

function bookPackage(packageType) {
    const pkg = packages[packageType];

    let selected = document.querySelector(`input[name="price-${packageType}"]:checked`);
    let price = selected ? Number(selected.value) : pkg.price;
    const formatted = price.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

    const message = `Thank you for your interest in our ${pkg.name}!\n\n` +
                   `Package Details:\n` +
                   `- Duration: ${pkg.duration}\n` +
                   `- Price: ${formatted}\n\n` +
                   `Our team will contact you shortly to complete your booking.`;
    alert(message);
}


function createLightbox() {
    if (document.querySelector('.lightbox-overlay')) return;
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.style.display = 'none';

    const content = document.createElement('div');
    content.className = 'lightbox-content';

    const img = document.createElement('img');
    img.className = 'lightbox-img';
    img.alt = '';

    const caption = document.createElement('div');
    caption.className = 'lightbox-caption';

    const closeBtn = document.createElement('div');
    closeBtn.className = 'lightbox-close';
    closeBtn.innerHTML = '✕';
    closeBtn.addEventListener('click', closeLightbox);

    content.appendChild(closeBtn);
    content.appendChild(img);
    content.appendChild(caption);
    overlay.appendChild(content);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) closeLightbox();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeLightbox();
    });
}

function openLightbox(src, captionText, altText) {
    createLightbox();
    const overlay = document.querySelector('.lightbox-overlay');
    const img = overlay.querySelector('.lightbox-img');
    const caption = overlay.querySelector('.lightbox-caption');
    img.src = src;
    img.alt = altText || '';
    caption.textContent = captionText || '';
    overlay.style.display = 'flex';
}

function closeLightbox() {
    const overlay = document.querySelector('.lightbox-overlay');
    if (overlay) overlay.style.display = 'none';
}

function bindGalleryLightbox() {
    document.querySelectorAll('.star-image img, .experience-gallery .thumbs img').forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', function() {
            const src = this.src.replace(/\b300x200\b/, '1200x800');
            const caption = this.nextElementSibling && this.nextElementSibling.tagName === 'P'
                ? this.nextElementSibling.textContent
                : this.alt || '';
            openLightbox(src, caption, this.alt || 'Gobi night sky');
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.price-options').forEach(container => {
        const pkg = container.dataset.package;
        container.addEventListener('change', () => {
            const selected = document.querySelector(`input[name="price-${pkg}"]:checked`);
            if (selected) {
                const display = container.parentElement.querySelector('.display-price');
                if (display) {
                    const amount = Number(selected.value);
                    display.textContent = amount.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
                }
            }
        });
    });
    document.querySelectorAll('.price-options').forEach(container => {
        const pkg = container.dataset.package;
        const selected = document.querySelector(`input[name="price-${pkg}"]:checked`);
        if (selected) {
            const display = container.parentElement.querySelector('.display-price');
            if (display) {
                const amount = Number(selected.value);
                display.textContent = amount.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
            }
        }
    });
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const section = document.querySelector(this.getAttribute('href'));
            if (section) section.scrollIntoView({ behavior: 'smooth' });
        });
    });

    window.addEventListener('scroll', () => {
        const packages = document.querySelectorAll('.package-card');
        packages.forEach(card => {
            const rect = card.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
            if (isVisible) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    });
    window.dispatchEvent(new Event('scroll'));
    const translations = {
        en: {
            logo: 'Gobi Desert Adventures',
            'nav.home': 'Home',
            'nav.stargazing': 'Stargazing',
            'nav.packages': 'Packages',
            'nav.getting': 'Getting There',
            'nav.contact': 'Contact',
            'hero.title': 'Experience the Magic of the Gobi Desert',
            'hero.subtitle': "Discover one of the world's most unique landscapes under starlit skies",
            'hero.cta': 'Explore Packages',
            'stargazing.title': 'Night Sky Experience',
            'star.caption1': 'Milky Way over the Dunes',
            'star.caption2': 'Desert Night Camp',
            'star.caption3': 'Celestial Desert View',
            'star.caption4': 'Milky Way Panorama',
            'star.caption5': 'Night Sky above Gobi',
            'star.caption6': 'Astrophotography Workshop Shot',
            'stargazing.desc': 'Experience the clearest night skies on Earth in the Gobi Desert, where stars shine with unprecedented brilliance',
            'exp.telescope.title': 'Telescope Nights',
            'exp.telescope.desc': 'Guided telescope sessions led by an astronomer — perfect for spotting planets, nebulae and the Milky Way.',
            'exp.astro.title': 'Astrophotography Workshop',
            'exp.astro.desc': 'Hands-on sessions to capture the night sky. We provide guidance for camera settings, composition, and post-processing tips.',
            'exp.camel.title': 'Night Camel Rides',
            'exp.camel.desc': 'Watch dusk turn into a brilliant canopy of stars while riding across silent dunes — a peaceful way to experience the night.',
            'exp.music.title': 'Nomad Music & Campfire',
            'exp.music.desc': 'Enjoy traditional throat singing and folk music under the stars while warming by the campfire — a cultural highlight.',
            'exp.vip.title': 'Private VIP Stargazing',
            'exp.vip.desc': 'Exclusive, private viewing with telescope and personal guide for VIP guests — ideal for proposals or special events.',
            'exp.hike.title': 'Sunrise Dune Hike',
            'exp.hike.desc': 'Combine night sky viewing with an early-morning hike to watch the desert glow at sunrise — incredible photo opportunities.',
            'exp.sand.title': 'Sandboarding',
            'exp.sand.desc': 'Adrenaline seekers can slide down the dunes on a sandboard — safe, guided runs for all skill levels.',
            'exp.fossil.title': 'Fossil & Geology Tours',
            'exp.fossil.desc': "Explore fossil beds and learn about the Gobi's unique geology with a trained guide — great for families and science lovers.",
            'exp.wildlife.title': 'Bactrian Camel & Wildlife Watching',
            'exp.wildlife.desc': 'Spot wild Bactrian camels, desert foxes and migratory birds in their natural habitat with guided sightings at dawn or dusk.',
            'exp.homestay.title': 'Nomad Homestay',
            'exp.homestay.desc': 'Stay with a local nomadic family to learn traditional herding life, cooking, and crafts — a meaningful cultural exchange.',
            'exp.balloon.title': 'Hot Air Balloon (Seasonal)',
            'exp.balloon.desc': 'When available, take a sunrise balloon flight to see miles of dunes and mountain ridges — a breathtaking aerial view.',
            'exp.horse.title': 'Horseback Riding',
            'exp.horse.desc': 'Short rides or multi-day treks on Mongolian horses allow deeper exploration of remote landscapes and campsites.',
            'exp.food.title': 'Mongolian Cuisine Tasting',
            'exp.food.desc': 'Sample local dishes like khuushuur and airag around the campfire — a warm, authentic culinary experience.',
            'gallery.title': 'Gallery — Gobi Night Sky',
            'gallery.thumb1': 'Gobi stars thumbnail 1',
            'gallery.thumb2': 'Gobi stars thumbnail 2',
            'gallery.thumb3': 'Gobi stars thumbnail 3',
            'gallery.note': 'Click any image to view full size and caption.',
            'getting.title': 'Getting to the Gobi Desert',
            'getting.intro': 'The Gobi Desert is remote but accessible — here are common ways travelers reach the region from Ulaanbaatar or nearby international gateways.',
            'transport.fly.title': 'Fly (International → Ulaanbaatar)',
            'transport.fly.li1': 'International flights arrive at Chinggis Khaan International Airport (UB).',
            'transport.fly.li2': 'From Ulaanbaatar, take a domestic flight to Dalanzadgad (DZN) — 1–1.5 hrs.',
            'transport.fly.li3': 'Estimate: $200–$600 (international), $100–$300 (domestic) depending on season.',
            'transport.fly.map': 'Open airport on map',
            'transport.train.title': 'Train',
            'transport.train.li1': 'Trains run from Ulaanbaatar to Sainshand or further south — slower but scenic.',
            'transport.train.li2': 'Travel time: 8–20+ hours depending on service and destination.',
            'transport.train.li3': 'Estimate: $20–$80 for train tickets; add local transfer or 4x4 for final legs.',
            'transport.road.title': 'Road / Overland Tours (4x4)',
            'transport.road.li1': 'Most guided tours use 4x4 jeeps from Ulaanbaatar or Dalanzadgad.',
            'transport.road.li2': 'Typical trip: 2–5 days depending on route and stops.',
            'transport.road.li3': 'Estimate: $150–$600 per person for multi-day tours (depends on inclusions).',
            'transport.bus.title': 'Bus',
            'transport.bus.li1': 'Long-distance buses run to towns near the Gobi (e.g., Dalanzadgad).',
            'transport.bus.li2': 'Budget option; travel times can be long and services infrequent.',
            'transport.bus.li3': 'Estimate: $20–$50 one-way.',
            'transport.self.title': 'Self-drive',
            'transport.self.li1': 'Requires a reliable 4x4 and desert driving experience; many parts are remote.',
            'transport.self.li2': 'Carry spare fuel, water, and GPS/satellite communication for safety.',
            'transport.private.title': 'Private Transfers & Helicopter',
            'transport.private.li1': 'VIP transfers (private vehicle or helicopter) available for faster, direct access.',
            'transport.private.li2': 'Estimate: variable — from a few hundred USD (private car) to several thousand (helicopter).',
            'tips.title': 'Practical tips',
            'tips.season': 'Best seasons: late spring to early autumn (May–September) for milder weather and clearer skies.',
            'tips.layers': 'Bring warm layers for night — desert nights can be very cold.',
            'tips.coverage': 'Cell coverage is limited; download maps and inform your guide of plans.',
            'tips.permits': 'Permits: some areas may require permits for research or protected zones — check ahead.',
            'packages.title': 'Our Travel Packages',
            'pkg.standard.title': 'Standard Adventure',
            'pkg.standard.airport': 'Airport pickup from Chinggis Khaan International',
            'pkg.standard.hotel': '2 nights at Bayangol Hotel (3★) in Ulaanbaatar',
            'pkg.standard.transfer': 'Return airport transfer',
            'pkg.standard.opt.per': '$1,099 — Per person',
            'pkg.standard.opt.couple': '$1,999 — Couple',
            'pkg.standard.opt.group': '$4,999 — Private group',

            'pkg.exclusive.title': 'Exclusive Experience',
            'pkg.exclusive.airport': 'VIP airport welcome at Chinggis Khaan International',
            'pkg.exclusive.hotel': '3 nights at Best Western Premier (4★) in Ulaanbaatar',
            'pkg.exclusive.transfer': 'Private luxury vehicle airport transfers',
            'pkg.exclusive.opt.per': '$2,999 — Per person',
            'pkg.exclusive.opt.couple': '$5,499 — Couple',
            'pkg.exclusive.opt.group': '$9,999 — Private group',

            'pkg.vip.title': 'VIP Journey',
            'pkg.vip.airport': 'Private VIP terminal at Chinggis Khaan International',
            'pkg.vip.hotel': '4 nights at Shangri-La Ulaanbaatar (5★)',
            'pkg.vip.transfer': 'Dedicated luxury vehicle & driver throughout',
            'pkg.vip.opt.per': '$7,999 — Per person',
            'pkg.vip.opt.couple': '$14,999 — Couple/Private',
            'pkg.vip.opt.group': '$24,999 — Private group',
            'btn.book': 'Book Now',
            'contact.title': 'Contact Us',
            'contact.name': 'Your Name',
            'contact.email': 'Your Email',
            'contact.message': 'Your Message',
            'contact.select': 'Select Package',
            'contact.send': 'Send Message',
            'footer': '© 2025 Gobi Desert Adventures. All rights reserved.'
        },
        mn: {
            logo: 'Говь Цөл Аялал',
            'nav.home': 'Нүүр',
            'nav.stargazing': 'Од ширтэх',
            'nav.packages': 'Багцууд',
            'nav.getting': 'Хаашаа хүрэх',
            'nav.contact': 'Холбоо барих',
            'hero.title': 'Говь цөлд очиж ид шидийг мэдрээрэй',
            'hero.subtitle': 'Одны гэрэл дор дэлхийн өвөрмөц ландшафтуудыг нээнэ үү',
            'hero.cta': 'Багцуудыг үзэх',
            'stargazing.title': 'Шөнийн тэнгэрийн туршлага',
            'star.caption1': 'Элсэн дээрх Сүүн зам',
            'star.caption2': 'Шөнийн лагер',
            'star.caption3': 'Тэнгэрийн өвөрмөц үзэмж',
            'star.caption4': 'Говийн сүүний замын панорама',
            'star.caption5': 'Говийн дээрх шөнийн тэнгэр',
            'star.caption6': 'Астро зурагчны сургалтын зураг',
            'stargazing.desc': 'Говь нь дэлхийн хамгийн цэвэр шөнийн тэнгэртэй газруудын нэг тул одод тод гэрэлтэнэ.',
            'exp.telescope.title': 'Телеcкопын шөнө',
            'exp.telescope.desc': 'Мэргэжлийн астрономичтой хамт телеcкоп ашиглан гараг, мананцарыг ажиглана.',
            'exp.telescope.li1': '16-инчийн мэргэжлийн зэрэглэлийн телескоп',
            'exp.telescope.li2': 'Мэргэжлийн астрономич хөтөч',
            'exp.telescope.li3': 'Гаргууд болон гүн тэнгэрийн үзэгдэл',
            'exp.telescope.li4': 'Халуун ундаа өгөх',
            'exp.telescope.li5': '2-3 цагийн үзүүлбэр',
            'exp.astro.title': 'Астро зурагны сургалт',
            'exp.astro.desc': 'Камерын тохиргоо, композици, постпроцессын зөвлөмж бүхий практик сургалт.',
            'exp.astro.li1': 'Түрээслэх камерын тоног төхөөрөмж',
            'exp.astro.li2': 'Мэргэжлийн гэрэл зурагчин хөтөч',
            'exp.astro.li3': 'Пост-процессын сургалт багтсан',
            'exp.astro.li4': 'Шилдэг зургуудаа авч явах',
            'exp.astro.li5': '4 цагийн хичээл',
            'exp.camel.title': 'Шөнийн тэмээний аялал',
            'exp.camel.desc': 'Элсэн дундуур шөнийн оддыг харж явна — тайван туршлага.',
            'exp.camel.li1': 'Туршлагатай тэмээчин хөтөч',
            'exp.camel.li2': 'Уламжлалт монгол эмээл',
            'exp.camel.li3': 'Нар жаргалтаас одны гэрэл хүртэл аялал',
            'exp.camel.li4': 'Цөлийн гэрэл зургийн зогсоолууд',
            'exp.camel.li5': '2 цагийн аялал',
            'exp.music.title': 'Номад хөгжим ба оч',
            'exp.music.desc': 'Хөтлөгчтэй уламжлалт дуу, хөгжимтэй хамт шөнийн соёлын туршлага.',
            'exp.music.li1': 'Уламжлалт хөөмий дуу',
            'exp.music.li2': 'Морин хуурын үзүүлбэр',
            'exp.music.li3': 'Монгол ардын үлгэр',
            'exp.music.li4': 'Уламжлалт зуушнууд',
            'exp.music.li5': '3 цагийн оройн туршлага',
            'exp.vip.title': 'VIP хувийн од ширтэх',
            'exp.vip.desc': 'Хувийн туслах болон телеcкоптой VIP үзэж сонирхох туршлага.',
            'exp.hike.title': 'Нар мандах үеийн элсэн дээр алхалт',
            'exp.hike.desc': 'Шөнийн туршлага ба өглөөний нар мандах алхаар элсэн дээрх гайхамшгийг харна.',
            'exp.sand.title': 'Сэндбординг',
            'exp.sand.desc': 'Мэргэжлийн зааварчилгаатай элсэн дээр гулгах үйл ажиллагаа.',
            'exp.fossil.title': 'Фосил болон геологи',
            'exp.fossil.desc': 'Фосилын талбайг судалж говийн геологийг ойлгох аялал.',
            'exp.wildlife.title': 'Хоёр товгор тэмээ болон байгаль',
            'exp.wildlife.desc': 'Говийн ан амьтад, шувуудыг ажиглах боломжтой.',
            'exp.homestay.title': 'Номад гэр бүлийн хонох',
            'exp.homestay.desc': 'Орон нутгийн номад гэр бүлтэй амьдарч уламжлалт амьдралыг сурах.',
            'exp.balloon.title': 'Халуун агаарын бөмбөг (улиралтай холбоотой)',
            'exp.balloon.desc': 'Боломжтой тохиолдолд нар мандах бөмбөгний нислэгээр элсэн талбайг дээшээс харна.',
            'exp.horse.title': 'Морь унах',
            'exp.horse.desc': 'Богино аялал эсвэл хэд хоногийн морьтой аялал.',
            'exp.food.title': 'Монгол хоол амталгаа',
            'exp.food.desc': 'khuushuur болон airag зэрэг уламжлалт хоолыг туршина.',
            'gallery.title': 'Галерей — Говийн шөнийн тэнгэр',
            'gallery.thumb1': 'Говь одны жижиг зураг 1',
            'gallery.thumb2': 'Говь одны жижиг зураг 2',
            'gallery.thumb3': 'Говь одны жижиг зураг 3',
            'gallery.note': 'Илүү том зурж, тайлбарыг үзэхийн тулд зураг дээр дарна уу.',
            'getting.title': 'Говь руу хэрхэн очих вэ',
            'getting.intro': 'Говь нь алслагдсан ч олж очих боломжтой — Улаанбаатар болон бусад хаалганаас хүрэх гол арга.',
            'transport.fly.title': 'Онгоц (Олон улсын → Улаанбаатар)',
            'transport.fly.li1': 'Олон улсын зорчигчид Чингис Хаан ОУНВ-д бууна.',
            'transport.fly.li2': 'Улаанбаатараас Даланзадгад руу дотоод нислэг авна — 1–1.5 цаг.',
            'transport.fly.li3': 'Тооцоолол: олон улсын $200–$600, дотоод $100–$300.',
            'transport.fly.map': 'Нисэх онгоцны буудлыг газрын зург дээр нээх',
            'transport.train.title': 'Төмөр зам',
            'transport.train.li1': 'Улаанбаатараас Сайншанд эсвэл өмнөд зүг рүү явах галт тэрэг байдаг — удаан боловч үзэсгэлэнтэй.',
            'transport.train.li2': 'Аяллын хугацаа: үйлчилгээний дагуу 8–20+ цаг.',
            'transport.train.li3': 'Тооцоолол: тасалбар $20–$80; нэмэлт 4x4 эсвэл нутгийн тээвэр шаардлагатай.',
            'transport.road.title': 'Зам / Оверланд аялал (4x4)',
            'transport.road.li1': 'Олон аялал 4x4 жип ашиглан Улаанбаатар эсвэл Даланзадгадасаа эхэлнэ.',
            'transport.road.li2': 'Ердийн аялал: маршрутаас хамаарч 2–5 өдөр.',
            'transport.road.li3': 'Тооцоолол: хэд хоногийн аялалд хүн бүр $150–$600.',
            'transport.bus.title': 'Автобус',
            'transport.bus.li1': 'Урт зайны автобусууд Говь руу ойролцоо хотууд руу явна (жишээ нь: Даланзадгад).',
            'transport.bus.li2': 'Хэмнэлттэй сонголт; удаан хугацаа зарцуулна.',
            'transport.bus.li3': 'Тооцоолол: нэг тал $20–$50.',
            'transport.self.title': 'Өөрөө жолоодох',
            'transport.self.li1': 'Найдвартай 4x4 шаардлагатай; ихэнх замууд алслагдсан.',
            'transport.self.li2': 'Нөөц түлш, ус болон GPS/супутник холбоо авч яваарай.',
            'transport.private.title': 'Хувийн дамжуулалт & Хеликоптер',
            'transport.private.li1': 'VIP дамжуулалт (хувийн авто эсвэл хеликоптер) ашиглаж хурдан очно.',
            'transport.private.li2': 'Өртөг: хувийн авто хэдэн зуун доллар; хеликоптер нь хэдэн мянган доллар байж болно.',
            'tips.title': 'Практик зөвлөмж',
            'tips.season': 'Сезон: Хавар оройноос намар эхний үе (5–9 сар) — цаг агаар зөөлөн, тэнгэр цэлмэг.',
            'tips.layers': 'Шөнө хөргөнө, дулаахан хувцас аваарай.',
            'tips.coverage': 'Сүлжээ хязгаарлагдмал; газрын зургийг урьдчилан татаж, хөтөчдөө хэлээрэй.',
            'tips.permits': 'Зарим бүсэд зөвшөөрөл шаардагдах тул шалгаарай.',
            'packages.title': 'Манай аяллын багцууд',
            'pkg.standard.title': 'Стандарт адал явдал',
            'pkg.standard.airport': 'Чингис Хаан ОУНВ-аас тосох үйлчилгээ',
            'pkg.standard.hotel': 'Улаанбаатар дахь Bayangol зочид буудал (3★) 2 шөнө',
            'pkg.standard.transfer': 'Асуултгүй буудалын тээвэр',
            'pkg.standard.opt.per': '$1,099 — Үнэлгээ нэг хүнд',
            'pkg.standard.opt.couple': '$1,999 — Хос',
            'pkg.standard.opt.group': '$4,999 — Част хувийн групп',
            'pkg.exclusive.title': 'Эксклюзив туршлага',
            'pkg.exclusive.airport': 'VIP үүсэлт Чингис Хаан ОУНВ-д',
            'pkg.exclusive.hotel': 'Улаанбаатар дахь Best Western Premier (4★) 3 шөнө',
            'pkg.exclusive.transfer': 'Хувийн люкс тээврийн үйлчилгээ',
            'pkg.exclusive.opt.per': '$2,999 — Нэг хүнд',
            'pkg.exclusive.opt.couple': '$5,499 — Хос',
            'pkg.exclusive.opt.group': '$9,999 — Част бүлэг',
            'pkg.vip.title': 'VIP аялал',
            'pkg.vip.airport': 'Чингис Хаан ОУНВ дахь хувийн VIP терминал',
            'pkg.vip.hotel': 'Шангри-Ла Улаанбаатар (5★) 4 шөнө',
            'pkg.vip.transfer': 'Тусгай люкс тээвэр болон жолооч',
            'pkg.vip.opt.per': '$7,999 — Нэг хүнд',
            'pkg.vip.opt.couple': '$14,999 — Хос/Хувийн',
            'pkg.vip.opt.group': '$24,999 — Хувийн бүлэг',
            'btn.book': 'Захиалах',
            'contact.title': 'Холбоо барих',
            'contact.name': 'Таны нэр',
            'contact.email': 'Таны имэйл',
            'contact.message': 'Таны мессеж',
            'contact.select': 'Багц сонгох',
            'contact.send': 'Илгээх',
            'footer': '© 2025 Говь Цөл Аялал. Бүх эрх хуулиар хамгаалагдсан.'
        },
        zh: {
            logo: '戈壁沙漠探险',
            'nav.home': '主页',
            'nav.stargazing': '观星',
            'nav.packages': '套餐',
            'nav.getting': '如何到达',
            'nav.contact': '联系我们',
            'hero.title': '体验戈壁沙漠的魔力',
            'hero.subtitle': '在星光下探索世界上最独特的景观之一',
            'hero.cta': '查看套餐',
            'stargazing.title': '夜空体验',
            'star.caption1': '沙丘上的银河',
            'star.caption2': '沙漠夜营地',
            'star.caption3': '天体沙漠景观',
            'star.caption4': '银河全景',
            'star.caption5': '戈壁上方的夜空',
            'star.caption6': '天文摄影工作坊照片',
            'stargazing.desc': '在戈壁沙漠体验地球上最清晰的夜空，星星闪耀着前所未有的光彩',
            'exp.telescope.title': '天文望远镜之夜',
            'exp.telescope.desc': '由天文学家带队的望远镜观测，适合观察行星、星云和银河。',
            'exp.astro.title': '天文摄影工作坊',
            'exp.astro.desc': '实操课程，教授相机设置、构图和后期处理技巧，捕捉夜空之美。',
            'exp.camel.title': '夜间骑骆驼',
            'exp.camel.desc': '黄昏时分骑行穿越静谧沙丘，抬头即见满天繁星。',
            'exp.music.title': '游牧音乐与篝火',
            'exp.music.desc': '在篝火旁欣赏传统喉歌与民谣，感受文化魅力。',
            'exp.vip.title': 'VIP 私人观星',
            'exp.vip.desc': '私人观星体验，配备望远镜与私人向导，适合重要时刻。',
            'exp.hike.title': '日出沙丘徒步',
            'exp.hike.desc': '夜观星后清晨徒步，观看沙漠在日出时分的光影变化，拍摄绝佳。',
            'exp.sand.title': '滑沙',
            'exp.sand.desc': '在导游的带领下滑下沙丘，适合寻求刺激的游客。',
            'exp.fossil.title': '化石与地质之旅',
            'exp.fossil.desc': '探索化石出露点，了解戈壁独特地质，适合家庭与科学爱好者。',
            'exp.wildlife.title': '双峰驼与野生动物观察',
            'exp.wildlife.desc': '清晨或傍晚观测双峰驼、沙漠狐狸和候鸟等野生动物。',
            'exp.homestay.title': '游牧家庭寄宿',
            'exp.homestay.desc': '与当地游牧家庭同住，学习传统畜牧生活、烹饪与手工艺。',
            'exp.balloon.title': '热气球（季节性）',
            'exp.balloon.desc': '若有安排，可在日出时乘热气球俯瞰广阔沙丘与山脉。',
            'exp.horse.title': '骑马',
            'exp.horse.desc': '短途骑行或多日骑行，深入探索偏远景观与营地。',
            'exp.food.title': '蒙古美食品尝',
            'exp.food.desc': '在篝火旁品尝当地美食，如羊肉饺子(khuushuur)与发酵马乳(airag)。',
            'gallery.title': '画廊 — 戈壁夜空',
            'gallery.thumb1': '戈壁星空缩略图 1',
            'gallery.thumb2': '戈壁星空缩略图 2',
            'gallery.thumb3': '戈壁星空缩略图 3',
            'gallery.note': '点击任意图片以查看大图和说明。',
            'getting.title': '如何到达戈壁沙漠',
            'getting.intro': '戈壁沙漠偏远但可到达——以下是从乌兰巴托或附近国际门户前往的常见方式。',
            'transport.fly.title': '飞行（国际 → 乌兰巴托）',
            'transport.fly.li1': '国际航班到达成吉思汗国际机场（UB）。',
            'transport.fly.li2': '从乌兰巴托可转飞达兰扎德嘎德（DZN）——约1–1.5小时。',
            'transport.fly.li3': '预计：国际航班 $200–$600，国内 $100–$300，视季节而定。',
            'transport.fly.map': '在地图中打开机场',
            'transport.train.title': '火车',
            'transport.train.li1': '火车从乌兰巴托开往赛音尚德或更南的方向——速度较慢但风景优美。',
            'transport.train.li2': '行程时间：视列车而定，约8–20+小时。',
            'transport.train.li3': '预计：火车票 $20–$80；另加本地接驳或 4x4。',
            'transport.road.title': '公路/越野团（4x4）',
            'transport.road.li1': '多数跟团路线由乌兰巴托或达兰扎德嘎德出发，使用4x4吉普。',
            'transport.road.li2': '常见行程：2–5天，具体视路线与停靠点而定。',
            'transport.road.li3': '预计：多日团每人 $150–$600（视包含项目而定）。',
            'transport.bus.title': '长途巴士',
            'transport.bus.li1': '长途巴士可到达靠近戈壁的小镇（如达兰扎德嘎德）。',
            'transport.bus.li2': '廉价选项；行程可能较长且班次不频繁。',
            'transport.bus.li3': '预计：单程 $20–$50。',
            'transport.self.title': '自驾',
            'transport.self.li1': '需要可靠的4x4与沙漠驾驶经验；许多路段十分偏远。',
            'transport.self.li2': '携带备用燃油、饮水及GPS/卫星通信设备以确保安全。',
            'transport.private.title': '私人接送与直升机',
            'transport.private.li1': 'VIP接送（私人车辆或直升机）可更快更直接抵达。',
            'transport.private.li2': '费用：视情况而定——私人车几百美元起，直升机通常数千美元。',
            'tips.title': '实用提示',
            'tips.season': '最佳季节：晚春至初秋（5–9月），天气较温和且夜空更通透。',
            'tips.layers': '夜间较冷，请携带保暖衣物。',
            'tips.coverage': '信号覆盖有限；请提前下载地图并告知向导路线。',
            'tips.permits': '部分区域可能需要许可，出行前请确认相关规定。',
            'packages.title': '我们的旅行套餐',
            'pkg.standard.title': '标准探险',
            'pkg.standard.airport': '成吉思汗国际机场接机服务',
            'pkg.standard.hotel': '乌兰巴托巴扬戈尔酒店(3★)两晚住宿',
            'pkg.standard.transfer': '往返机场接送',
            'pkg.standard.opt.per': '$1,099 — 每人',
            'pkg.standard.opt.couple': '$1,999 — 双人',
            'pkg.standard.opt.group': '$4,999 — 私人团',
            'pkg.exclusive.title': '尊享体验',
            'pkg.exclusive.airport': '成吉思汗国际机场贵宾欢迎服务',
            'pkg.exclusive.hotel': '乌兰巴托贝斯特韦斯特尊贵酒店(4★)三晚住宿',
            'pkg.exclusive.transfer': '专享豪华车接送服务',
            'pkg.exclusive.opt.per': '$2,999 — 每人',
            'pkg.exclusive.opt.couple': '$5,499 — 双人',
            'pkg.exclusive.opt.group': '$9,999 — 私人团',
            'pkg.vip.title': 'VIP 行程',
            'pkg.vip.airport': '成吉思汗国际机场专属VIP航站楼',
            'pkg.vip.hotel': '乌兰巴托香格里拉酒店(5★)四晚住宿',
            'pkg.vip.transfer': '专属豪华车和司机全程服务',
            'pkg.vip.opt.per': '$5,999 — 每人',
            'pkg.vip.opt.couple': '$10,999 — 双人/私人',
            'pkg.vip.opt.group': '$19,999 — 私人团',
            'btn.book': '立即预订',
            'contact.title': '联系我们',
            'contact.name': '您的姓名',
            'contact.email': '您的邮箱',
            'contact.message': '您的留言',
            'contact.select': '选择套餐',
            'contact.send': '发送消息',
            'footer': '© 2025 戈壁沙漠探险。保留所有权利。'
        },
        ru: {
            logo: 'Приключения в пустыне Гоби',
            'nav.home': 'Главная',
            'nav.stargazing': 'Наблюдение за звездами',
            'nav.packages': 'Пакеты',
            'nav.getting': 'Как добраться',
            'nav.contact': 'Контакты',
            'hero.title': 'Ощутите магию пустыни Гоби',
            'hero.subtitle': 'Откройте для себя один из самых уникальных ландшафтов под звездным небом',
            'hero.cta': 'Посмотреть пакеты',
            'stargazing.title': 'Ночное небо',
            'star.caption1': 'Млечный путь над дюнами',
            'star.caption2': 'Ночной лагерь в пустыне',
            'star.caption3': 'Небесный вид пустыни',
            'star.caption4': 'Панорама Млечного пути',
            'star.caption5': 'Ночное небо над Гоби',
            'star.caption6': 'Фото с мастер-класса по астрофотографии',
            'stargazing.desc': 'Почувствуйте чистейшее ночное небо на Земле в пустыне Гоби, где звезды сияют как нигде.',
            'exp.telescope.title': 'Ночи с телескопом',
            'exp.telescope.desc': 'Наблюдения с телескопом под руководством астронома — отличная возможность увидеть планеты и туманности.',
            'exp.astro.title': 'Мастер-класс по астрофотографии',
            'exp.astro.desc': 'Практические занятия по съемке ночного неба: настройки камеры, композиция и постобработка.',
            'exp.camel.title': 'Ночные поездки на верблюдах',
            'exp.camel.desc': 'Езда по тихим дюнам на закате, под тысячами звезд.',
            'exp.music.title': 'Кочевая музыка и костер',
            'exp.music.desc': 'Традиционная музыка у костра — культурная жемчужина вечера.',
            'exp.vip.title': 'VIP — частное наблюдение',
            'exp.vip.desc': 'Частное наблюдение со специальным гидом и телескопом — идеально для особых случаев.',
            'exp.hike.title': 'Восход на дюне',
            'exp.hike.desc': 'Комбинация ночного наблюдения и утреннего похода для съемки рассвета над пустыней.',
            'exp.sand.title': 'Сэндбординг',
            'exp.sand.desc': 'Спуск по дюнам на сэндборде под руководством инструктора.',
            'exp.fossil.title': 'Экскурсии по окаменелостям и геологии',
            'exp.fossil.desc': 'Исследуйте местонахождение окаменелостей и узнайте о уникальной геологии Гоби.',
            'exp.wildlife.title': 'Двугорбые верблюды и наблюдение за животными',
            'exp.wildlife.desc': 'Наблюдайте за дикими верблюдами, песчаными лисицами и перелетными птицами.',
            'exp.homestay.title': 'Кочевая семья — гостевой дом',
            'exp.homestay.desc': 'Проживание в семье кочевников, знакомство с традициями, кухней и ремеслами.',
            'exp.balloon.title': 'Воздушный шар (по сезону)',
            'exp.balloon.desc': 'Рассветный полет на воздушном шаре над дюнами (при наличии).',
            'exp.horse.title': 'Езда верхом',
            'exp.horse.desc': 'Короткие прогулки или многодневные маршруты на монгольских лошадях.',
            'exp.food.title': 'Дегустация монгольской кухни',
            'exp.food.desc': 'Попробуйте блюда, такие как khuushuur и airag у костра.',
            'gallery.title': 'Галерея — Ночное небо Гоби',
            'gallery.thumb1': 'Эскиз звёзд Гоби 1',
            'gallery.thumb2': 'Эскиз звёзд Гоби 2',
            'gallery.thumb3': 'Эскиз звёзд Гоби 3',
            'gallery.note': 'Нажмите на изображение, чтобы посмотреть в полном размере и описание.',
            'getting.title': 'Как добраться до пустыни Гоби',
            'getting.intro': 'Гоби удалена, но доступна — вот способы добраться из Улан-Батора и прилегающих точек.',
            'transport.fly.title': 'Самолет (международный → Улан-Батор)',
            'transport.fly.li1': 'Международные рейсы прилетают в международный аэропорт Чингис Хаан (UB).',
            'transport.fly.li2': 'Из Улан-Батора можно внутренним рейсом добраться до Даланзадгада (DZN) — 1–1.5 ч.',
            'transport.fly.li3': 'Оценка: $200–$600 (международный), $100–$300 (внутренний).',
            'transport.fly.map': 'Открыть аэропорт на карте',
            'transport.train.title': 'Поезд',
            'transport.train.li1': 'Поезда идут из Улан-Батора в Сайншанд или дальше на юг — медленнее, но живописно.',
            'transport.train.li2': 'Время в пути: 8–20+ часов в зависимости от сервиса.',
            'transport.train.li3': 'Оценка: $20–$80 за билет; добавьте местный трансфер или 4x4.',
            'transport.road.title': 'Автотур / внедорожные туры (4x4)',
            'transport.road.li1': 'Большинство туров используют джипы 4x4 из Улан-Батора или Даланзадгада.',
            'transport.road.li2': 'Типичная поездка: 2–5 дней в зависимости от маршрута.',
            'transport.road.li3': 'Оценка: $150–$600 на человека для многодневных туров.',
            'transport.bus.title': 'Автобус',
            'transport.bus.li1': 'Длинные автобусные рейсы идут в города рядом с Гоби (например, Даланзадгад).',
            'transport.bus.li2': 'Бюджетный вариант; время в пути длинное, рейсы нечастые.',
            'transport.bus.li3': 'Оценка: $20–$50 в одну сторону.',
            'transport.self.title': 'Самостоятельная поездка',
            'transport.self.li1': 'Требуется надежный 4x4 и опыт вождения в пустыне; многие участки удалены.',
            'transport.self.li2': 'Возьмите запас топлива, воду и GPS/спутниковую связь для безопасности.',
            'transport.private.title': 'Частный трансфер и вертолет',
            'transport.private.li1': 'Доступны VIP-трансферы (авто или вертолет) для быстрого доступа.',
            'transport.private.li2': 'Оценка: от нескольких сотен USD (частный автомобиль) до нескольких тысяч (вертолет).',
            'tips.title': 'Практические советы',
            'tips.season': 'Лучшее время: поздняя весна — ранняя осень (май–сентябрь).',
            'tips.layers': 'Берите теплую одежду для ночи — в пустыне прохладно.',
            'tips.coverage': 'Покрытие мобильной связи ограничено; скачайте карты заранее.',
            'tips.permits': 'В некоторых зонах нужны разрешения — уточняйте заранее.',
            'packages.title': 'Наши турпакеты',
            'pkg.standard.title': 'Стандартное приключение',
            'pkg.standard.airport': 'Встреча в международном аэропорту Чингисхан',
            'pkg.standard.hotel': '2 ночи в отеле Баянгол (3★) в Улан-Баторе',
            'pkg.standard.transfer': 'Трансфер из/в аэропорт',
            'pkg.standard.opt.per': '$1,099 — За человека',
            'pkg.standard.opt.couple': '$1,999 — Пара',
            'pkg.standard.opt.group': '$4,999 — Частная группа',
            'pkg.exclusive.title': 'Эксклюзивный опыт',
            'pkg.exclusive.airport': 'VIP-встреча в международном аэропорту Чингисхан',
            'pkg.exclusive.hotel': '3 ночи в Best Western Premier (4★) в Улан-Баторе',
            'pkg.exclusive.transfer': 'Трансфер на частном люкс-автомобиле',
            'pkg.exclusive.opt.per': '$2,999 — За человека',
            'pkg.exclusive.opt.couple': '$5,499 — Пара',
            'pkg.exclusive.opt.group': '$9,999 — Частная группа',
            'pkg.vip.title': 'VIP путешествие',
            'pkg.vip.airport': 'Частный VIP-терминал в аэропорту Чингисхан',
            'pkg.vip.hotel': '4 ночи в Shangri-La Улан-Батор (5★)',
            'pkg.vip.transfer': 'Персональный люкс-автомобиль с водителем на весь период',
            'pkg.vip.opt.per': '$5,999 — за человека',
            'pkg.vip.opt.couple': '$10,999 — пара/частный',
            'pkg.vip.opt.group': '$19,999 — частная группа',
            'btn.book': 'Забронировать',
            'contact.title': 'Свяжитесь с нами',
            'contact.name': 'Ваше имя',
            'contact.email': 'Ваш email',
            'contact.message': 'Ваше сообщение',
            'contact.select': 'Выберите пакет',
            'contact.send': 'Отправить сообщение',
            'footer': '© 2025 Приключения в пустыне Гоби. Все права защищены.'
        },
        ko: {
            logo: '고비 사막 어드벤처',
            'nav.home': '홈',
            'nav.stargazing': '별보기',
            'nav.packages': '패키지',
            'nav.getting': '가는 방법',
            'nav.contact': '문의',
            'hero.title': '고비 사막의 마법을 경험하세요',
            'hero.subtitle': '별빛 아래 세계에서 가장 독특한 풍경 중 하나를 발견하세요',
            'hero.cta': '패키지 보기',
            'stargazing.title': '야간 하늘 체험',
            'star.caption1': '모래 언덕 위의 은하수',
            'star.caption2': '사막 야영',
            'star.caption3': '천체가 보이는 사막 풍경',
            'star.caption4': '은하수 파노라마',
            'star.caption5': '고비 위의 밤하늘',
            'star.caption6': '천체 사진 워크숍 사진',
            'stargazing.desc': '고비 사막에서 지구상에서 가장 맑은 밤하늘을 경험하세요. 별들이 유난히 밝게 빛납니다.',
            'exp.telescope.title': '망원경 관측의 밤',
            'exp.telescope.desc': '천문학자와 함께하는 망원경 관측 — 행성, 성운, 은하수를 관찰하기에 좋습니다.',
            'exp.astro.title': '천체사진 워크숍',
            'exp.astro.desc': '카메라 설정, 구성, 후처리 방법을 가르쳐드리는 실습 세션입니다.',
            'exp.camel.title': '야간 낙타 타기',
            'exp.camel.desc': '해질녘에 고요한 모래언덕을 가로지르며 별빛을 감상하세요.',
            'exp.music.title': '유목민 음악과 모닥불',
            'exp.music.desc': '모닥불 옆에서 전통 음악을 감상하며 문화 체험을 즐기세요.',
            'exp.vip.title': 'VIP 프라이빗 관측',
            'exp.vip.desc': '프라이빗 가이드와 망원경이 제공되는 전용 관측으로 특별한 순간에 적합합니다.',
            'exp.hike.title': '일출 사구 하이킹',
            'exp.hike.desc': '야간 관측 후 이른 아침 하이킹으로 일출의 색을 감상하세요.',
            'exp.sand.title': '샌드보딩',
            'exp.sand.desc': '가이드와 함께 안전하게 사구를 내려오는 스릴 있는 액티비티입니다.',
            'exp.fossil.title': '화석 및 지질 투어',
            'exp.fossil.desc': '화석지와 고비의 독특한 지질을 배우는 투어입니다.',
            'exp.wildlife.title': '낙타 및 야생동물 관찰',
            'exp.wildlife.desc': '두봉낙타, 사막여우, 철새 등을 관찰할 수 있는 기회입니다.',
            'exp.homestay.title': '유목민 홈스테이',
            'exp.homestay.desc': '지역 유목민 가정에 머물며 전통 생활과 요리, 공예를 배워보세요.',
            'exp.balloon.title': '열기구 (시즌한정)',
            'exp.balloon.desc': '가능 시 일출 열기구 투어로 사구와 능선을 공중에서 감상하세요.',
            'exp.horse.title': '승마',
            'exp.horse.desc': '짧은 승마 또는 다일 투어로 더 깊은 지역 탐험이 가능합니다.',
            'exp.food.title': '몽골 요리 시식',
            'exp.food.desc': 'khuushuur 및 airag 같은 지역 요리를 모닥불 옆에서 맛보세요.',
            'gallery.title': '갤러리 — 고비의 밤하늘',
            'gallery.thumb1': '고비 별 축소 이미지 1',
            'gallery.thumb2': '고비 별 축소 이미지 2',
            'gallery.thumb3': '고비 별 축소 이미지 3',
            'gallery.note': '이미지를 클릭하면 큰 사진과 설명을 볼 수 있습니다.',
            'getting.title': '고비 사막으로 가는 방법',
            'getting.intro': '고비는 외진 지역이지만 접근 가능합니다 — 우란바토르 또는 인근 관문에서 가는 일반적인 방법입니다.',
            'transport.fly.title': '항공 (국제 → 우란바토르)',
            'transport.fly.li1': '국제선은 칭기즈 칸 국제공항(UB)에 도착합니다.',
            'transport.fly.li2': '우란바토르에서 달란자드가드(DZN)까지 국내선을 이용하세요 — 약 1–1.5시간.',
            'transport.fly.li3': '예상비용: 국제 $200–$600, 국내 $100–$300(성수기 여부에 따라 상이).',
            'transport.fly.map': '지도에서 공항 열기',
            'transport.train.title': '기차',
            'transport.train.li1': '기차는 우란바토르에서 사이인샨드 등 남쪽으로 운행 — 느리지만 경치가 아름답습니다.',
            'transport.train.li2': '소요시간: 서비스에 따라 8–20시간 이상.',
            'transport.train.li3': '예상비: 기차표 $20–$80; 현지 이동 또는 4x4 추가.',
            'transport.road.title': '도로/오버랜드 투어 (4x4)',
            'transport.road.li1': '대부분의 투어는 우란바토르 또는 달란자드가드에서 4x4 지프를 이용합니다.',
            'transport.road.li2': '일반 일정: 경로에 따라 2–5일.',
            'transport.road.li3': '예상비: 다일 투어 1인당 $150–$600 (포함 항목에 따라 상이).',
            'transport.bus.title': '버스',
            'transport.bus.li1': '장거리 버스는 고비 인근 도시(예: 달란자드가드)까지 운행합니다.',
            'transport.bus.li2': '저비용 옵션; 시간이 길고 운행 빈도가 낮을 수 있습니다.',
            'transport.bus.li3': '예상비: 편도 $20–$50.',
            'transport.self.title': '자가운전',
            'transport.self.li1': '신뢰할 수 있는 4x4와 사막 주행 경험 필요; 많은 구간이 외딴 지역입니다.',
            'transport.self.li2': '예비 연료, 물, GPS/위성 통신 장비를 지참하세요.',
            'transport.private.title': '프라이빗 전용/헬리콥터',
            'transport.private.li1': 'VIP 전용 차량 또는 헬리콥터로 더 빠르게 도착할 수 있습니다.',
            'transport.private.li2': '비용: 몇 백 달러(전용차)에서 수 천 달러(헬리콥터)까지 다양합니다.',
            'tips.title': '실용 팁',
            'tips.season': '최적 시즌: 늦봄 ~ 초가을(5–9월).',
            'tips.layers': '밤에는 매우 추울 수 있으니 따뜻한 옷을 준비하세요.',
            'tips.coverage': '통신 범위가 제한적입니다; 지도를 미리 다운로드하고 가이드에게 알리세요.',
            'tips.permits': '일부 지역은 허가가 필요할 수 있습니다 — 사전에 확인하세요.',
            'packages.title': '여행 패키지',
            'pkg.standard.title': '스탠다드 어드벤처',
            'pkg.standard.airport': '칭기스칸 국제공항 픽업 서비스',
            'pkg.standard.hotel': '울란바토르 바양골 호텔(3★) 2박',
            'pkg.standard.transfer': '공항 왕복 이동 서비스',
            'pkg.standard.opt.per': '₩1,600,000 — 1인',
            'pkg.standard.opt.couple': '₩2,900,000 — 커플',
            'pkg.standard.opt.group': '₩7,250,000 — 프라이빗 그룹',
            'pkg.exclusive.title': '익스클루시브 체험',
            'pkg.exclusive.airport': '칭기스칸 국제공항 VIP 웰컴 서비스',
            'pkg.exclusive.hotel': '울란바토르 베스트 웨스턴 프리미어(4★) 3박',
            'pkg.exclusive.transfer': '프라이빗 럭셔리 차량 이동 서비스',
            'pkg.exclusive.opt.per': '₩4,350,000 — 1인',
            'pkg.exclusive.opt.couple': '₩8,000,000 — 커플',
            'pkg.exclusive.opt.group': '₩14,500,000 — 프라이빗 그룹',
            'pkg.vip.title': 'VIP 여정',
            'pkg.vip.airport': '칭기스칸 국제공항 프라이빗 VIP 터미널',
            'pkg.vip.hotel': '울란바토르 샹그릴라(5★) 4박',
            'pkg.vip.transfer': '전용 럭셔리 차량 및 기사 상시 대기',
            'pkg.vip.opt.per': '₩8,700,000 — 1인',
            'pkg.vip.opt.couple': '₩16,000,000 — 커플/개인',
            'pkg.vip.opt.group': '₩30,000,000 — 개인 그룹',
            'btn.book': '예약하기',
            'contact.title': '문의하기',
            'contact.name': '이름',
            'contact.email': '이메일',
            'contact.message': '메시지',
            'contact.select': '패키지 선택',
            'contact.send': '전송',
            'footer': '© 2025 고비 사막 어드벤처. 판권 소유.'
        },
        ja: {
            logo: 'ゴビ砂漠アドベンチャー',
            'nav.home': 'ホーム',
            'nav.stargazing': '星空体験',
            'nav.packages': 'パッケージ',
            'nav.getting': '行き方',
            'nav.contact': 'お問い合わせ',
            'hero.title': 'ゴビ砂漠の魔法を体験する',
            'hero.subtitle': '星明かりの下で世界で最もユニークな風景のひとつを発見しましょう',
            'hero.cta': 'パッケージを探す',
            'stargazing.title': '夜空の体験',
            'star.caption1': '砂丘の上の天の川',
            'star.caption2': '砂漠の夜のキャンプ',
            'star.caption3': '天空の砂漠の眺め',
            'star.caption4': '天の川のパノラマ',
            'star.caption5': 'ゴビの上の夜空',
            'star.caption6': '天体写真ワークショップの写真',
            'stargazing.desc': 'ゴビ砂漠で地球上で最も澄んだ夜空を体験してください。星々が格別に輝きます。',
            'exp.telescope.title': '望遠鏡ナイト',
            'exp.telescope.desc': '天文学者による望遠鏡観測 — 惑星や星雲、天の川を見るのに最適です。',
            'exp.astro.title': '天体写真ワークショップ',
            'exp.astro.desc': 'カメラ設定、構図、ポスト処理の実践的なセッションで夜空を撮影します。',
            'exp.camel.title': '夜のラクダライド',
            'exp.camel.desc': '夕暮れに静かな砂丘を駆け抜け、満天の星を眺めます。',
            'exp.music.title': '遊牧民の音楽と焚き火',
            'exp.music.desc': '焚き火のそばで伝統音楽を楽しむ文化的なハイライト。',
            'exp.vip.title': 'VIP プライベート観察',
            'exp.vip.desc': '専用ガイドと望遠鏡によるプライベート観察 — 特別な場面に最適。',
            'exp.hike.title': '日の出の砂丘ハイク',
            'exp.hike.desc': '夜空観察と組み合わせた早朝のハイクで日の出を楽しめます。',
            'exp.sand.title': 'サンドボーディング',
            'exp.sand.desc': 'ガイド付きで砂丘を滑るスリル満点の体験。',
            'exp.fossil.title': '化石と地質ツアー',
            'exp.fossil.desc': '化石の跡を探索し、ゴビの独特な地質について学びます。',
            'exp.wildlife.title': 'ラクダと野生動物の観察',
            'exp.wildlife.desc': '野生のラクダ、砂漠のキツネ、渡り鳥などを観察します。',
            'exp.homestay.title': '遊牧民ホームステイ',
            'exp.homestay.desc': '地元の遊牧民と暮らし、伝統的な生活や料理、工芸を学びます。',
            'exp.balloon.title': '熱気球（季節限定）',
            'exp.balloon.desc': '可能な場合、日の出の熱気球で砂丘や尾根を上空から眺めます。',
            'exp.horse.title': '乗馬',
            'exp.horse.desc': '短い乗馬や数日間のトレックで遠隔地やキャンプ場を探索します。',
            'exp.food.title': 'モンゴル料理の試食',
            'exp.food.desc': 'khuushuurやairagなどの郷土料理を焚き火のそばで味わいます。',
            'gallery.title': 'ギャラリー — ゴビの夜空',
            'gallery.thumb1': 'ゴビの星サムネイル1',
            'gallery.thumb2': 'ゴビの星サムネイル2',
            'gallery.thumb3': 'ゴビの星サムネイル3',
            'gallery.note': '画像をクリックして拡大表示と説明を確認してください。',
            'getting.title': 'ゴビ砂漠への行き方',
            'getting.intro': 'ゴビは遠隔地ですが到達可能です。ウランバートルや近隣の国際ゲートウェイから行く一般的な方法を以下に示します。',
            'transport.fly.title': '飛行機（国際 → ウランバートル）',
            'transport.fly.li1': '国際線はチンギス・ハーン国際空港（UB）に到着します。',
            'transport.fly.li2': 'ウランバートルからダランザドガド（DZN）への国内線で約1〜1.5時間です。',
            'transport.fly.li3': '目安：国際線 $200–$600、国内線 $100–$300（季節により変動）。',
            'transport.fly.map': '地図で空港を開く',
            'transport.train.title': '列車',
            'transport.train.li1': '列車はウランバートルからサインシャンドやさらに南へ運行します — ゆっくりですが景色が良いです。',
            'transport.train.li2': '所要時間：サービスによりますが約8〜20時間以上。',
            'transport.train.li3': '目安：列車チケット $20–$80；現地送迎や4x4は別途。',
            'transport.road.title': '車/オーバーランドツアー（4x4）',
            'transport.road.li1': '多くのツアーはウランバートルまたはダランザドガド発の4x4ジープを使用します。',
            'transport.road.li2': '一般的な行程：ルートと停車地により2〜5日。',
            'transport.road.li3': '目安：数日間のツアーは1人当たり $150–$600（内容により変動）。',
            'transport.bus.title': 'バス',
            'transport.bus.li1': '長距離バスはゴビ近辺の町（例：ダランザドガド）まで運行します。',
            'transport.bus.li2': '予算向けオプション；移動時間が長く便数が少ない場合があります。',
            'transport.bus.li3': '目安：片道 $20–$50。',
            'transport.self.title': '自走',
            'transport.self.li1': '信頼できる4x4と砂漠走行の経験が必要；多くの区間は人里離れています。',
            'transport.self.li2': '予備燃料、水、GPS/衛星通信を携行して安全を確保してください。',
            'transport.private.title': 'プライベート送迎 & ヘリコプター',
            'transport.private.li1': 'VIP送迎（専用車またはヘリ）でより早く直接アクセスできます。',
            'transport.private.li2': '目安：専用車は数百ドル〜、ヘリコプターは数千ドル。',
            'tips.title': '実用的なヒント',
            'tips.season': 'ベストシーズン：晩春〜初秋（5〜9月）。',
            'tips.layers': '夜は非常に冷えることがあるので防寒具を用意してください。',
            'tips.coverage': '携帯の電波は限定的です；地図をダウンロードしガイドに計画を伝えてください。',
            'tips.permits': '一部の地域は許可が必要な場合があります — 事前に確認してください。',
            'packages.title': '私たちの旅行パッケージ',
            'pkg.standard.title': 'スタンダードアドベンチャー',
            'pkg.standard.airport': 'チンギスハーン国際空港お迎えサービス',
            'pkg.standard.hotel': 'ウランバートルバヤンゴルホテル(3★)2泊',
            'pkg.standard.transfer': '空港往復送迎',
            'pkg.standard.opt.per': '$1,099 — 1人',
            'pkg.standard.opt.couple': '$1,999 — カップル',
            'pkg.standard.opt.group': '$4,999 — プライベートグループ',
            'pkg.exclusive.title': 'エクスクルーシブ体験',
            'pkg.exclusive.airport': 'チンギスハーン国際空港VIP出迎えサービス',
            'pkg.exclusive.hotel': 'ウランバートルベストウェスタンプレミア(4★)3泊',
            'pkg.exclusive.transfer': '専用高級車送迎サービス',
            'pkg.exclusive.opt.per': '$2,999 — 1人',
            'pkg.exclusive.opt.couple': '$5,499 — カップル',
            'pkg.exclusive.opt.group': '$9,999 — プライベートグループ',
            'pkg.vip.title': 'VIPジャーニー',
            'pkg.vip.airport': 'チンギスハーン国際空港プライベートVIPターミナル',
            'pkg.vip.hotel': 'ウランバートルシャングリラホテル(5★)4泊',
            'pkg.vip.transfer': '専属高級車とドライバー終日対応',
            'pkg.vip.opt.per': '$5,999 — 1名あたり',
            'pkg.vip.opt.couple': '$10,999 — カップル/プライベート',
            'pkg.vip.opt.group': '$19,999 — プライベートグループ',
            'btn.book': '予約する',
            'contact.title': 'お問い合わせ',
            'contact.name': 'お名前',
            'contact.email': 'メールアドレス',
            'contact.message': 'メッセージ',
            'contact.select': 'パッケージを選択',
            'contact.send': '送信',
            'footer': '© 2025 ゴビ砂漠アドベンチャー。全著作権所有。'
        }
    };

    function translatePage(lang) {
        try {
            if (!translations[lang]) lang = 'en';
            document.documentElement.lang = lang;

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                const text = (translations[lang] && translations[lang][key]) || (translations['en'] && translations['en'][key]) || null;
                if (text === null) {
                    console.warn(`Missing translation for key: ${key} (lang: ${lang})`);
                } else {
                    el.textContent = text;
                }
            });

            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                const text = (translations[lang] && translations[lang][key]) || (translations['en'] && translations['en'][key]) || null;
                if (text === null) {
                    console.warn(`Missing placeholder translation for key: ${key} (lang: ${lang})`);
                } else {
                    el.placeholder = text;
                }
            });

            packages.Standard.name = translations[lang] && translations[lang]['pkg.standard.title'] ? translations[lang]['pkg.standard.title'] : packages.Standard.name;
            packages.Exclusive.name = translations[lang] && translations[lang]['pkg.exclusive.title'] ? translations[lang]['pkg.exclusive.title'] : packages.Exclusive.name;
            packages.VIP.name = translations[lang] && translations[lang]['pkg.vip.title'] ? translations[lang]['pkg.vip.title'] : packages.VIP.name;

        } catch (err) {
            console.error('translatePage error:', err);
        }
    }

    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            translatePage(e.target.value);
        });
    }

    translatePage('en');
});