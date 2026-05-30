// ===== LOVE TIMER (Counting UP from Jan 17, 2025) =====
function updateLoveTimer() {
    const startDate = new Date('2025-01-17T00:00:00');
    const now = new Date();

    // Calculate years and months
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate hours, minutes, seconds from remaining time today
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    document.getElementById('years').textContent = String(years).padStart(2, '0');
    document.getElementById('months').textContent = String(months).padStart(2, '0');
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update love timer every second
updateLoveTimer();
setInterval(updateLoveTimer, 1000);

// ===== FLOATING HEARTS =====
function createHeart() {
    const heartsContainer = document.getElementById('hearts-bg');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');

    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    heartsContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 12000);
}

// Create hearts periodically
setInterval(createHeart, 800);

// Create initial hearts
for (let i = 0; i < 10; i++) {
    setTimeout(createHeart, i * 300);
}

// ===== SCROLL ANIMATIONS =====
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.timeline-content, .letter-envelope, .gallery-item, .countdown-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// ===== ACTIVE NAV DOT =====
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navDots = document.querySelectorAll('.nav-dot');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navDots.forEach(dot => {
                    dot.classList.remove('active');
                    if (dot.getAttribute('href') === '#' + id) {
                        dot.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.5
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-content');
    const scrolled = window.pageYOffset;
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    handleScrollAnimations();
    updateActiveNav();
});

// ===== CURSOR SPARKLE EFFECT =====
document.addEventListener('click', (e) => {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.fontSize = '1.5rem';
    sparkle.style.zIndex = '9999';
    sparkle.style.transition = 'all 0.8s ease';
    sparkle.textContent = '💖';

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.style.transform = 'translateY(-50px) scale(0)';
        sparkle.style.opacity = '0';
    }, 10);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
});


// ===== LANGUAGE TOGGLE (ENGLISH / KHMER) =====
let currentLang = 'en';

const translations = {
    en: {
        heroTitle: 'Happy Anniversary',
        heroName: 'Julie ❤️ Kheang',
        heroSubtitle: '1 Year & 5 Months of Loving You',
        heroDate: 'January 17, 2025 — Forever',
        scrollBtn: '↓ Scroll to begin our story',
        countdownTitle: 'Our Love Time Together',
        countdownSubtitle: 'Since January 17, 2025 ❤️',
        countdownYears: 'Years',
        countdownMonths: 'Months',
        countdownDays: 'Days',
        countdownHours: 'Hours',
        countdownMinutes: 'Minutes',
        countdownSeconds: 'Seconds',
        letterTitle: 'A Letter For You',
        letterGreeting: 'My Dearest Julie,',
        letterP1: 'From the very first moment I met you, I knew my life was about to change forever. Every day with you feels like a gift I never knew I needed.',
        letterP2: 'We started our journey on January 17, 2025, and since then, you\'ve filled my world with so much love, laughter, and meaning. Through all the good memories and the bad ones too — we\'ve grown stronger together.',
        letterP3: 'I remember our first dates at Koh Pich and Aeon Phnom Penh — those moments are forever etched in my heart. The way you smiled, the way we talked for hours, the way everything just felt right when I was with you.',
        letterP4: 'Your cooking is so delicious — every meal you make feels like home. You\'re so cute when you\'re angry, and it makes me love you even more. And no matter what happens, you always stay with me. That means everything.',
        letterP5: 'We\'ve been through a lot together, and every challenge has only made me love you more. You are my best friend, my partner, my everything.',
        letterP6: 'I love you so much, Julie. More than words could ever express. Here\'s to many more years of us. ❤️',
        letterSignature: 'Forever yours,<br>With all my love 💕',
        timelineTitle: 'Our Love Story',
        timeline1Date: 'January 17, 2025',
        timeline1Title: 'The Day It All Began 💫',
        timeline1Text: 'We officially became a couple. The best decision of my life was choosing to be with you.',
        timeline2Date: 'First Date',
        timeline2Title: 'Koh Pich 🌅',
        timeline2Text: 'Our first date at Koh Pich — walking together, talking about everything and nothing. The beginning of something magical.',
        timeline3Date: 'First Date',
        timeline3Title: 'Aeon Phnom Penh 🛍️',
        timeline3Text: 'Watching movies, eating, laughing together at Aeon. Simple moments that became unforgettable memories.',
        timeline4Date: 'Through the months',
        timeline4Title: 'The Good Times 🌈',
        timeline4Text: 'All the happy moments — the dates, the calls, the surprises, the "I love you"s that never get old.',
        timeline5Date: 'Through the months',
        timeline5Title: 'The Tough Times 💪',
        timeline5Text: 'We faced challenges too, but we never gave up on each other. Every storm made our love stronger.',
        timeline6Date: 'June 17, 2026',
        timeline6Title: 'Our Anniversary 🎉❤️',
        timeline6Text: 'Celebrating 1 year and 5 months of love, growth, and happiness together. Here\'s to forever!',
        galleryTitle: 'Our Memories Together',
        gallerySubtitle: 'Every photo tells a piece of our story 📸',
        songTitle: 'Our Song 🎵',
        songSubtitle: 'The melody that reminds me of you',
        songInstruction: 'Add your special song here!',
        songTip: 'You can embed a Spotify or YouTube link below:',
        finalName: 'Julie,',
        finalMessage: 'You are the best thing that ever happened to me. I promise to love you, cherish you, and stand by you through everything life throws at us.',
        finalHearts: '❤️ I Love You So Much ❤️',
        finalForever: 'Today, tomorrow, and always.',
        langBtn: '🇰🇭 ខ្មែរ'
    },
    km: {
        heroTitle: 'រីករាយខួបអនុស្សាវរីយ៍',
        heroName: 'Julie ❤️ Kheang',
        heroSubtitle: '១ ឆ្នាំ និង ៥ ខែ នៃការស្រឡាញ់អូន',
        heroDate: '១៧ មករា ២០២៥ — រហូតទៅ',
        scrollBtn: '↓ រំកិលដើម្បីចាប់ផ្តើមរឿងរបស់យើង',
        countdownTitle: 'រយៈពេលស្នេហ៍របស់យើង',
        countdownSubtitle: 'ចាប់តាំងពី ១៧ មករា ២០២៥ ❤️',
        countdownYears: 'ឆ្នាំ',
        countdownMonths: 'ខែ',
        countdownDays: 'ថ្ងៃ',
        countdownHours: 'ម៉ោង',
        countdownMinutes: 'នាទី',
        countdownSeconds: 'វិនាទី',
        letterTitle: 'សំបុត្រសម្រាប់អូន',
        letterGreeting: 'Julie ជាទីស្រឡាញ់របស់បង,',
        letterP1: 'ចាប់ពីពេលដំបូងដែលបងជួបអូន បងដឹងថាជីវិតបងនឹងផ្លាស់ប្តូរជារៀងរហូត។ រាល់ថ្ងៃជាមួយអូនគឺជាអំណោយដែលបងមិនដែលដឹងថាបងត្រូវការ។',
        letterP2: 'យើងចាប់ផ្តើមដំណើររបស់យើងនៅថ្ងៃទី ១៧ មករា ២០២៥ ហើយចាប់តាំងពីពេលនោះមក អូនបានបំពេញពិភពលោករបស់បងដោយក្តីស្រឡាញ់ សំណើច និងអត្ថន័យ។ តាមរយៈអនុស្សាវរីយ៍ល្អៗ និងអាក្រក់ — យើងបានរឹងមាំជាងមុន។',
        letterP3: 'បងចាំការណាត់ជួបដំបូងរបស់យើងនៅកោះពេជ្រ និង Aeon ភ្នំពេញ — ពេលវេលាទាំងនោះត្រូវបានចារឹកក្នុងបេះដូងបងជារៀងរហូត។ របៀបដែលអូនញញឹម របៀបដែលយើងនិយាយគ្នារាប់ម៉ោង របៀបដែលអ្វីៗទាំងអស់មានអារម្មណ៍ត្រឹមត្រូវនៅពេលបងនៅជាមួយអូន។',
        letterP4: 'ម្ហូបដែរអូនធ្វើឆ្ងាញ់ខ្លាំងណាស់ — រាល់អាហារដែលអូនធ្វើមានអារម្មណ៍ដូចជាផ្ទះ។ អូនគួរឱ្យស្រឡាញ់នៅពេលអូនខឹង ហើយវាធ្វើឱ្យបងស្រឡាញ់អូនកាន់តែខ្លាំង។ ហើយមិនស្នើអ្វីកើតឡើង អូនតែងតែនៅជាមួយបង។ នេះមានអត្ថន័យជាច្រើនសម្រាប់បង។',
        letterP5: 'យើងបានឆ្លងកាត់រឿងជាច្រើនជាមួយគ្នា ហើយរាល់បញ្ហាប្រឈមបានធ្វើឱ្យបងស្រឡាញ់អូនកាន់តែខ្លាំង។ អូនគឺជាមិត្តល្អបំផុត ដៃគូ និងអ្វីៗទាំងអស់របស់បង។',
        letterP6: 'បងស្រឡាញ់អូនខ្លាំងណាស់ Julie។ ច្រើនជាងពាក្យអាចបញ្ជាក់បាន។ សម្រាប់ឆ្នាំជាច្រើនទៀតរបស់យើង។ ❤️',
        letterSignature: 'របស់អូនជារៀងរហូត,<br>ដោយក្តីស្រឡាញ់ទាំងអស់ 💕',
        timelineTitle: 'រឿងស្នេហ៍របស់យើង',
        timeline1Date: '១៧ មករា ២០២៥',
        timeline1Title: 'ថ្ងៃដែលអ្វីៗចាប់ផ្តើម 💫',
        timeline1Text: 'យើងក្លាយជាគូស្នេហ៍ជាផ្លូវការ។ ការសម្រេចចិត្តល្អបំផុតក្នុងជីវិតបងគឺជ្រើសរើសនៅជាមួយអូន។',
        timeline2Date: 'ការណាត់ជួបដំបូង',
        timeline2Title: 'កោះពេជ្រ 🌅',
        timeline2Text: 'ការណាត់ជួបដំបូងរបស់យើងនៅកោះពេជ្រ — ដើរជាមួយគ្នា និយាយអំពីអ្វីៗទាំងអស់។ ការចាប់ផ្តើមនៃអ្វីដែលអស្ចារ្យ។',
        timeline3Date: 'ការណាត់ជួបដំបូង',
        timeline3Title: 'Aeon ភ្នំពេញ 🛍️',
        timeline3Text: 'មើលគុន ញ៉ាំអាហារ សើចជាមួយគ្នានៅ Aeon។ ពេលវេលាសាមញ្ញដែលក្លាយជាអនុស្សាវរីយ៍មិនអាចបំភ្លេចបាន។',
        timeline4Date: 'ពេញមួយខែៗ',
        timeline4Title: 'ពេលវេលាល្អៗ 🌈',
        timeline4Text: 'រាល់ពេលវេលារីករាយ — ការណាត់ជួប ការហៅទូរស័ព្ទ ការភ្ញាក់ផ្អើល ពាក្យ "បងស្រឡាញ់អូន" ដែលមិនដែលចាស់។',
        timeline5Date: 'ពេញមួយខែៗ',
        timeline5Title: 'ពេលវេលាលំបាក 💪',
        timeline5Text: 'យើងប្រឈមនឹងបញ្ហាប្រឈមផងដែរ ប៉ុន្តែយើងមិនដែលបោះបង់គ្នាទេ។ រាល់ព្យុះបានធ្វើឱ្យស្នេហ៍របស់យើងរឹងមាំជាងមុន។',
        timeline6Date: '១៧ មិថុនា ២០២៦',
        timeline6Title: 'ខួបអនុស្សាវរីយ៍របស់យើង 🎉❤️',
        timeline6Text: 'អបអរ ១ ឆ្នាំ និង ៥ ខែ នៃក្តីស្រឡាញ់ ការរីកចម្រើន និងសុភមង្គលជាមួយគ្នា។ សម្រាប់រៀងរហូត!',
        galleryTitle: 'អនុស្សាវរីយ៍របស់យើង',
        gallerySubtitle: 'រូបថតនីមួយៗប្រាប់រឿងរបស់យើង 📸',
        songTitle: 'បទចម្រៀងរបស់យើង 🎵',
        songSubtitle: 'បទភ្លេងដែលរំលឹកបងពីអូន',
        songInstruction: 'បន្ថែមបទចម្រៀងពិសេសរបស់អ្នកនៅទីនេះ!',
        songTip: 'អ្នកអាចបញ្ចូល Spotify ឬ YouTube link ខាងក្រោម:',
        finalName: 'Julie,',
        finalMessage: 'អូនគឺជារឿងល្អបំផុតដែលបានកើតឡើងចំពោះបង។ បងសន្យាថានឹងស្រឡាញ់អូន ថែរក្សាអូន និងឈរនៅក្បែរអូនតាមរយៈអ្វីៗទាំងអស់ដែលជីវិតបោះមកយើង។',
        finalHearts: '❤️ បងស្រឡាញ់អូនខ្លាំងណាស់ ❤️',
        finalForever: 'ថ្ងៃនេះ ថ្ងៃស្អែក និងជារៀងរហូត។',
        langBtn: '🇬🇧 English'
    }
};

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'km' : 'en';
    applyTranslations();
}

function applyTranslations() {
    const t = translations[currentLang];

    // Hero
    document.querySelector('.hero-title').textContent = t.heroTitle;
    document.querySelector('.hero-name').textContent = t.heroName;
    document.querySelector('.hero-subtitle').textContent = t.heroSubtitle;
    document.querySelector('.hero-date').textContent = t.heroDate;
    document.querySelector('.scroll-btn').textContent = t.scrollBtn;

    // Countdown
    document.querySelector('.countdown-section .section-title').textContent = t.countdownTitle;
    document.querySelector('.countdown-subtitle').textContent = t.countdownSubtitle;
    const labels = document.querySelectorAll('.countdown-label');
    labels[0].textContent = t.countdownYears;
    labels[1].textContent = t.countdownMonths;
    labels[2].textContent = t.countdownDays;
    labels[3].textContent = t.countdownHours;
    labels[4].textContent = t.countdownMinutes;
    labels[5].textContent = t.countdownSeconds;

    // Letter
    document.querySelector('.letter-section .section-title').textContent = t.letterTitle;
    document.querySelector('.letter-greeting').textContent = t.letterGreeting;
    const letterPs = document.querySelectorAll('.letter-paper p:not(.letter-greeting):not(.letter-signature)');
    letterPs[0].textContent = t.letterP1;
    letterPs[1].textContent = t.letterP2;
    letterPs[2].textContent = t.letterP3;
    letterPs[3].textContent = t.letterP4;
    letterPs[4].textContent = t.letterP5;
    letterPs[5].textContent = t.letterP6;
    document.querySelector('.letter-signature').innerHTML = t.letterSignature;

    // Timeline
    document.querySelector('.timeline-section .section-title').textContent = t.timelineTitle;
    const timelineItems = document.querySelectorAll('.timeline-content');
    const timelineData = [
        { date: t.timeline1Date, title: t.timeline1Title, text: t.timeline1Text },
        { date: t.timeline2Date, title: t.timeline2Title, text: t.timeline2Text },
        { date: t.timeline3Date, title: t.timeline3Title, text: t.timeline3Text },
        { date: t.timeline4Date, title: t.timeline4Title, text: t.timeline4Text },
        { date: t.timeline5Date, title: t.timeline5Title, text: t.timeline5Text },
        { date: t.timeline6Date, title: t.timeline6Title, text: t.timeline6Text },
    ];
    timelineItems.forEach((item, i) => {
        item.querySelector('.timeline-date').textContent = timelineData[i].date;
        item.querySelector('h3').textContent = timelineData[i].title;
        item.querySelector('p').textContent = timelineData[i].text;
    });

    // Gallery
    document.querySelector('.gallery-section .section-title').textContent = t.galleryTitle;
    document.querySelector('.gallery-subtitle').textContent = t.gallerySubtitle;

    // Song
    document.querySelector('.song-section .section-title').textContent = t.songTitle;
    document.querySelector('.song-subtitle').textContent = t.songSubtitle;
    document.querySelector('.song-instruction').textContent = t.songInstruction;
    document.querySelector('.song-tip').textContent = t.songTip;

    // Final
    document.querySelector('.final-content h2').textContent = t.finalName;
    document.querySelector('.final-message').textContent = t.finalMessage;
    document.querySelector('.final-hearts').textContent = t.finalHearts;
    document.querySelector('.final-forever').textContent = t.finalForever;

    // Button
    document.getElementById('langToggle').textContent = t.langBtn;
}


// ===== GALLERY EDIT MODE (Drag & Drop + Photo Position) =====
let editMode = false;
let draggedItem = null;

function toggleEditMode() {
    editMode = !editMode;
    const btn = document.getElementById('editGalleryBtn');
    const items = document.querySelectorAll('.gallery-item');
    const hint = document.getElementById('editHint');

    if (editMode) {
        btn.textContent = '✅ Done Editing';
        btn.classList.add('active');
        hint.textContent = '🔀 Drag photos to rearrange them. Click a photo to adjust its position.';
        items.forEach(item => {
            item.classList.add('editing');
            item.setAttribute('draggable', 'true');
        });
        addDragListeners();
    } else {
        btn.textContent = '✏️ Edit Gallery';
        btn.classList.remove('active');
        hint.textContent = '💡 Click "Edit Gallery" to rearrange or adjust photos';
        items.forEach(item => {
            item.classList.remove('editing');
            item.setAttribute('draggable', 'false');
        });
        removeDragListeners();
    }
}

function addDragListeners() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragend', handleDragEnd);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('dragenter', handleDragEnter);
        item.addEventListener('dragleave', handleDragLeave);
        item.addEventListener('drop', handleDrop);
        item.addEventListener('click', handlePhotoClick);
    });
}

function removeDragListeners() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        item.removeEventListener('dragstart', handleDragStart);
        item.removeEventListener('dragend', handleDragEnd);
        item.removeEventListener('dragover', handleDragOver);
        item.removeEventListener('dragenter', handleDragEnter);
        item.removeEventListener('dragleave', handleDragLeave);
        item.removeEventListener('drop', handleDrop);
        item.removeEventListener('click', handlePhotoClick);
    });
}

function handleDragStart(e) {
    draggedItem = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.classList.remove('drag-over');
    });
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDragEnter(e) {
    e.preventDefault();
    if (this !== draggedItem) {
        this.classList.add('drag-over');
    }
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    this.classList.remove('drag-over');

    if (draggedItem !== this) {
        const grid = document.getElementById('galleryGrid');
        const allItems = [...grid.querySelectorAll('.gallery-item')];
        const draggedIdx = allItems.indexOf(draggedItem);
        const droppedIdx = allItems.indexOf(this);

        if (draggedIdx < droppedIdx) {
            grid.insertBefore(draggedItem, this.nextSibling);
        } else {
            grid.insertBefore(draggedItem, this);
        }
    }
}

function handlePhotoClick(e) {
    if (!editMode) return;
    const img = this.querySelector('img');
    if (!img) return;

    // Cycle through object-fit positions
    const positions = ['center', 'top', 'bottom', 'left', 'right'];
    const current = img.style.objectPosition || 'center';
    const currentIdx = positions.indexOf(current);
    const nextIdx = (currentIdx + 1) % positions.length;
    img.style.objectPosition = positions[nextIdx];

    // Show feedback
    const feedback = document.createElement('div');
    feedback.style.cssText = 'position:absolute;top:10px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.8);color:#fff;padding:5px 12px;border-radius:20px;font-size:0.75rem;z-index:10;';
    feedback.textContent = 'Position: ' + positions[nextIdx];
    this.style.position = 'relative';
    this.appendChild(feedback);
    setTimeout(() => feedback.remove(), 1000);
}
