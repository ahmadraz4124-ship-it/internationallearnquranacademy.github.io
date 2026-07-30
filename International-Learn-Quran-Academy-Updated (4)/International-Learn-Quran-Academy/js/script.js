/**
 * International Learn Quran Academy — Official JavaScript
 * File: js/script.js
 */

// --- 1. PAGE NAVIGATION SYSTEM ---
function showPage(pageId) {
    // Tamam page views ko chupayein
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.add('hidden');
    });
    
    // Target page ko show karein
    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }

    // Active navigation button ke background ko handle karein
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-stone-900');
    });
    const activeBtn = document.getElementById('nav-' + pageId);
    if (activeBtn) {
        activeBtn.classList.add('bg-stone-900');
    }
    
    // Page ke top par smooth scroll karein
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Course card par click karne se form par select aur scroll karne ka system
function enrollInCourse(courseName) {
    // Agar user home page par nahi hai toh pehle index.html par bhejenge
    if (!window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
        window.location.href = `index.html?course=${encodeURIComponent(courseName)}#contact`;
        return;
    }
    
    // Dropdown menu mein target course auto-select karein
    const selectElem = document.getElementById('studentCourse');
    if (selectElem) {
        selectElem.value = courseName;
    }

    // Scroll karein smooth tareeqe se free trial form par
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Check if URL has course auto-select parameters on load
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = urlParams.get('course');
    if (courseParam) {
        const selectElem = document.getElementById('studentCourse');
        if (selectElem) selectElem.value = decodeURIComponent(courseParam);
        
        setTimeout(() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }
});

// --- 2. MOBILE MENU TOGGLE ---
function toggleMenu() { 
    document.getElementById('mobile-menu').classList.toggle('hidden'); 
}


// --- 3. HERO SLIDER SETUP (WITH FIXED HTML REDIRECTION) ---
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

// Slider content data array
// Bismillah image + "International Learn Quran Academy" brand line stay fixed in the HTML.
// Only the bold title, the short SEO tagline, and the transparent button change per slide.
const BTN_CLASS = "inline-flex items-center justify-center gap-2 border-2 border-white bg-transparent hover:bg-white hover:text-darkText text-white text-xs md:text-sm font-semibold px-7 py-2.5 md:py-3 rounded uppercase tracking-wider transition-all duration-300";

const slideData = [
    {
        title: "Learn Quran",
        tagline: "Certified tutors teaching Tajweed, Hifz & Quran translation online.",
        btnHtml: `<a href="contact.html" class="${BTN_CLASS}">Contact Us <i class="fa-solid fa-arrow-right-long"></i></a>`
    },
    {
        title: "Online Quran Classes",
        tagline: "Flexible one-on-one classes for kids and adults, anytime, anywhere.",
        btnHtml: `<a href="index.html#contact" class="${BTN_CLASS}">Book Your Free Trial <i class="fa-solid fa-arrow-right-long"></i></a>`
    },
    {
        title: "Certified Female Tutors",
        tagline: "Dedicated, certified tutors offering flexible timing for every student.",
        btnHtml: `<a href="packages.html" class="${BTN_CLASS}">View Our Packages <i class="fa-solid fa-arrow-right-long"></i></a>`
    },
    {
        title: "Expert Quran Tutors",
        tagline: "Watch how our experienced scholars make learning Quran simple.",
        btnHtml: `<a href="videos/academy-video.mp4" target="_blank" class="${BTN_CLASS}">View Our Academy Video <i class="fa-solid fa-circle-play"></i></a>`
    }
];

function updateSlider() {
    if(!slides.length) return;
    
    // Image Slides update karein
    slides.forEach((slide, index) => {
        slide.style.opacity = index === currentSlide ? '1' : '0';
        const img = slide.querySelector('img');
        if(img) {
            if(index === currentSlide) { img.classList.add('ken-burns'); } 
            else { img.classList.remove('ken-burns'); }
        }
    });
    
    // Slider Dots update karein
    dots.forEach((dot, index) => {
        dot.className = index === currentSlide 
            ? 'w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-2 border-white bg-white cursor-pointer transition-all duration-300' 
            : 'w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full border-2 border-white bg-transparent cursor-pointer transition-all duration-300';
    });
    
    // Texts content change animation wrapper
    const wrapper = document.getElementById('hero-content-wrapper');
    if (wrapper) {
        wrapper.style.opacity = '0';
        wrapper.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            document.getElementById('hero-slide-title').innerHTML = slideData[currentSlide].title;
            document.getElementById('hero-tagline').innerHTML = slideData[currentSlide].tagline;
            document.getElementById('hero-action-space').innerHTML = slideData[currentSlide].btnHtml;
            
            wrapper.style.opacity = '1';
            wrapper.style.transform = 'translateY(0px)';
        }, 300);
    }
}

function setSlide(index) { currentSlide = index; updateSlider(); }
function nextSlide() { currentSlide = (currentSlide + 1) % slides.length; updateSlider(); }

// Slider intervals aur initialization
setInterval(nextSlide, 6000); // 6 Second auto transition
updateSlider();


// --- 4. TESTIMONIALS SLIDER ---
let activeTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-slide');

function showTestimonial(index) {
    testimonials.forEach((slide, idx) => {
        slide.classList.remove('active');
        if (idx === index) {
            slide.classList.add('active');
        }
    });
}

function nextTestimonial() {
    if(!testimonials.length) return;
    activeTestimonial = (activeTestimonial + 1) % testimonials.length;
    showTestimonial(activeTestimonial);
}

function prevTestimonial() {
    if(!testimonials.length) return;
    activeTestimonial = (activeTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(activeTestimonial);
}

if(testimonials.length) {
    setInterval(nextTestimonial, 6000);
}


// --- 5. APPLICATION FORM SUBMIT & WHATSAPP REDIRECTION ---
function handleFormSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('studentName').value.trim();
    const email = document.getElementById('studentEmail').value.trim();
    const whatsapp = document.getElementById('studentWhatsapp').value.trim();
    const course = document.getElementById('studentCourse').value;

    const targetPhone = "923078524124";
    const messageText = `Hello,
A new student has applied for the 3-Day Free Trial.
Student Details:
Name: ${name}
Email: ${email}
WhatsApp: ${whatsapp}
Selected Course: ${course}`;

    const encodedText = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    document.getElementById('trialForm').reset();
}


// --- 6. DYNAMIC BLOGS SYSTEM (DATA & MODAL) ---
const blogsData = {
    1: {
        title: "Benefits of Learning the Quran",
        tag: "Quran Guidance",
        image: "images/blogging1.jpeg",
        content: `Learning the Holy Quran is a journey that brings infinite blessings, peace, and guidelines to navigate life. The Prophet Muhammad (PBUH) said: "The best of you are those who learn the Quran and teach it."
🔑 Key Benefits:
1. Spiritual Elevation: Reciting even a single letter of the Holy Quran rewards you tenfold. It brings closeness to Allah.
2. Mental Peace: Regular recitation acts as a natural remedy for anxiety and stress, soothing the heart.
3. Character Development: The Quran acts as a comprehensive guide for ethics, moral values, and social behaviour.
4. Professional Success: Structuring your day around Quranic learning instills discipline that benefits your daily life.
At International Learn Quran Academy, we provide customized learning courses for adults and kids to start this beautiful journey from the comfort of their homes.`
    },
    2: {
        title: "The Absolute Importance of Tajweed",
        tag: "Tajweed Rules",
        image: "images/blogging2.jpeg",
        content: `Tajweed refers to the set of rules governing the pronunciation of Quranic Arabic. Since Arabic is a highly precise language, minor pronunciation changes can alter the meanings of holy verses entirely.
Why learning Tajweed is essential:
• Protection against mistakes: Proper rules protect readers from making errors in pronunciation while reciting.
• Authentic recitation: It allows you to read the Quran in the exact beautiful melody and style revealed to Prophet Muhammad (PBUH).
• Spiritual connection: Proper pronunciation unlocks the deep, authentic rhythm of the divine text.
Our Certified Female & Male Tutors specialize in simplifying complex Tajweed checkpoints for kids and beginners.`
    },
    3: {
        title: "Online Quran Learning for Young Kids",
        tag: "Kids Education",
        image: "images/blogging3.jpeg",
        content: `Teaching young children Quran online requires specialized interactive methodologies. In today's digital era, engaging kids is both an opportunity and a challenge.
Smart strategies we use:
1. Gamified Quranic Lessons: Integrating quizzes and virtual rewards keeps kids excited.
2. Personalized Focus: One-on-one sessions ensure that each child progresses at their own comfortable pace.
3. Interactive Audio-Visual Tools: Interactive Madani Qaida lessons make identifying Arabic letters fun.
Starting children early helps solidify core foundational Islamic values that stay with them forever.`
    },
    4: {
        title: "How to Build a Daily Quran Habit",
        tag: "Daily Routine",
        image: "images/blogging4.jpeg",
        content: `Consistency is key in Islamic practices. Building a daily habit of reciting the Quran keeps you spiritually aligned throughout the busy week.
How to start:
• Begin Small: Dedicate just 5 to 10 minutes or recite half a page daily after Fajr or Isha.
• Define a Fixed Slot: Consistency is easier when tied to an existing habit (like after prayers).
• Understand Meanings: Read with translation to build a personal emotional connection with the message of Allah.
Our flexible 24/7 schedules allow you to slot classes at the perfect hour of your daily routine map.`
    },
    5: {
        title: "Memorizing the Quran Made Easy",
        tag: "Hifz Guide",
        image: "images/blogging5.jpeg",
        content: `Hifz-ul-Quran is a noble achievement. While it requires dedication, our instructors use time-tested traditional strategies optimized for online learners.
Key revision systems:
• Sabaq: Fresh new verses memorized and recited daily to the teacher.
• Sabqi: Recent lessons (last 10-15 pages) revised daily to prevent memory slip.
• Manzil: Distant parts of the Quran revised in cycles to keep the whole text active.
With structured guidance, memorizing the Quran becomes a realistic, structured, and beautiful goal.`
    },
    6: {
        title: "The Importance of Daily Duas in Life",
        tag: "Islamic Life",
        image: "images/blogging6.jpeg",
        content: `Dua (supplication) is the brain of worship. Integrating beautiful daily Sunnah duas into your routine offers constant protection and blessings.
Beneficial habits:
• Morning and Evening Duas for ultimate protection against negativity.
• Duas before meals, sleeping, and waking up to remember Allah in every minor action.
• Seeking forgiveness (Istighfar) regularly to keep the heart pure.
We cover all essential daily duas and Islamic ethics in our foundational Islamic Studies and Salah courses.`
    }
};

function openBlog(id) {
    window.location.href = `blog-single.html?id=${id}`;
}

function closeBlog() {
    const modal = document.getElementById('blog-modal');
    if(modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

window.onclick = function(event) {
    const modal = document.getElementById('blog-modal');
    if (event.target == modal) {
        closeBlog();
    }
}