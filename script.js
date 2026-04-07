// --- Futuristic Portfolio 2026 Script ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Translation Data
    const translations = {
        en: {
            nav_start: "START",
            nav_about: "ABOUT",
            nav_store: "STORE",
            nav_work: "WORK",
            nav_contact: "CONTACT",
            hero_tag: "FUTURE IS NOW",
            hero_title: "CREATING <br> <span>DIGITAL</span> <br> REALITY.",
            hero_desc: "Fullstack Developer & 3D Designer pushing the boundaries of web experiences.",
            ai_tag: "01. AI VISION",
            ai_title: "ARTIFICIAL INTELLIGENCE ART",
            ai_desc: "The fusion of future vision and logic — a digital masterpiece created through artificial intelligence.",
            about_title: "02. <br> ABOUT ME",
            about_p1: "I am a developer who combines creative design with perfect coding. Each project is a new world and a problem-solving journey for me.",
            about_p2: "Creating the future of technology today is my main goal.",
            store_tag: "03. PREMIUM STORE",
            store_p1: "AI PROMPTS",
            store_p2: "3D ASSETS",
            store_p3: "PREMIUM UI",
            add_to_cart: "ADD TO CART",
            projects_tag: "04. WORK",
            p1_title: "AI VISION",
            p2_title: "ECOMMERCE 3D",
            p3_title: "CYBER APP",
            contact_hero: "LET'S TALK.",
            link_telegram: "TELEGRAM",
            link_instagram: "INSTAGRAM",
            link_email: "EMAIL"
        },
        uz: {
            nav_start: "BOSHLASH",
            nav_about: "HAQIMDA",
            nav_store: "DO'KON",
            nav_work: "LOYIHALAR",
            nav_contact: "ALOQA",
            hero_tag: "KELAJAK SHU YERDA",
            hero_title: "RAQAMLI <br> <span>VOQEALIK</span> <br> YARATAMIZ.",
            hero_desc: "Fullstack dasturchi va 3D dizayner — veb-tajribalar chegarasini kengaytiradi.",
            ai_tag: "01. AI TASVIR",
            ai_title: "SUN'IY INTELLEKT SAN'ATI",
            ai_desc: "Kelajak tasavvuri va mantiqning uyg'unligi — sun'iy intellekt orqali yaratilgan raqamli san'at asari.",
            about_title: "02. <br> MEN HAQIMDA",
            about_p1: "Men kreativ dizayn va mukammal kodlashni birlashtiruvchi dasturchiman. Har bir loyiha men uchun yangi bir olam va muammo yechimi.",
            about_p2: "Kelajak texnologiyalarini bugundan yaratish — mening asosiy maqsadim.",
            store_tag: "03. PREMIUM DO'KON",
            store_p1: "AI PROMPTLARI",
            store_p2: "3D MODELLAR",
            store_p3: "PREMIUM UI",
            add_to_cart: "SAVATGA QO'SHISH",
            projects_tag: "04. ISHLARIM",
            p1_title: "AI TASVIR",
            p2_title: "3D DO'KON",
            p3_title: "KIBER ILOVA",
            contact_hero: "GAPLASHAMIZ.",
            link_telegram: "TELEGRAM",
            link_instagram: "INSTAGRAM",
            link_email: "EMAIL"
        }
    };

    let currentLang = localStorage.getItem('portfolio_lang') || 'uz';

    const updateLanguage = (lang) => {
        const elements = document.querySelectorAll('[data-t]');
        gsap.to(elements, {
            opacity: 0, y: 5, duration: 0.3, stagger: 0.01,
            onComplete: () => {
                elements.forEach(el => {
                    const key = el.getAttribute('data-t');
                    if (translations[lang][key]) el.innerHTML = translations[lang][key];
                });
                document.getElementById('lang-toggle').innerText = lang.toUpperCase();
                gsap.to(elements, { opacity: 1, y: 0, duration: 0.5, stagger: 0.01 });
            }
        });
        localStorage.setItem('portfolio_lang', lang);
    };

    const setInitialLang = (lang) => {
        const elements = document.querySelectorAll('[data-t]');
        elements.forEach(el => {
            const key = el.getAttribute('data-t');
            if (translations[lang][key]) el.innerHTML = translations[lang][key];
        });
        document.getElementById('lang-toggle').innerText = lang.toUpperCase();
    };
    setInitialLang(currentLang);

    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'uz' ? 'en' : 'uz';
        updateLanguage(currentLang);
    });

    // 2. Custom Cursor
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0, posX = 0, posY = 0, fPosX = 0, fPosY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX; mouseY = e.clientY;
    });

    gsap.to({}, 0.016, {
        repeat: -1,
        onRepeat: () => {
            posX += (mouseX - posX) / 6; posY += (mouseY - posY) / 6;
            fPosX += (mouseX - fPosX) / 12; fPosY += (mouseY - fPosY) / 12;
            gsap.set(cursor, { left: posX - 6, top: posY - 6 });
            gsap.set(follower, { left: fPosX - 20, top: fPosY - 20 });
        }
    });

    const interactive = document.querySelectorAll('a, button, .project-item, .product-card, .ai-container');
    interactive.forEach(el => {
        el.addEventListener('mouseenter', () => gsap.to(follower, { scale: 2.5, background: "rgba(255,255,255,0.1)" }));
        el.addEventListener('mouseleave', () => gsap.to(follower, { scale: 1, background: "transparent" }));
    });

    // 3. Navigation Visibility
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 200) nav.classList.add('visible');
        else nav.classList.remove('visible');
    });

    // 4. Three.js Background Cloud
    const bgContainer = document.getElementById('canvas-container');
    if(bgContainer && typeof THREE !== 'undefined') {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        bgContainer.appendChild(renderer.domElement);

        const points = new THREE.Points(new THREE.SphereGeometry(10, 32, 32), new THREE.PointsMaterial({ size: 0.05, color: '#3b82f6', transparent: true, opacity: 0.5 }));
        scene.add(points);
        camera.position.z = 20;

        const animate = () => {
            requestAnimationFrame(animate);
            points.rotation.y += 0.001;
            renderer.render(scene, camera);
        };
        animate();
    }

    // 5. Digital Store Logic
    let cartItems = 0;
    const cartCount = document.getElementById('cart-count');
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            cartItems++;
            if(cartCount) cartCount.innerText = cartItems;
            gsap.fromTo(btn, { scale: 0.9 }, { scale: 1, duration: 0.3, ease: "elastic.out(1, 0.3)" });
            gsap.to('#cart-bag', { scale: 1.2, duration: 0.1, yoyo: true, repeat: 1 });
        });
    });

    // 6. Three.js Product Previews
    const setupProduct3D = (containerId, type) => {
        const container = document.getElementById(containerId);
        if(!container || typeof THREE === 'undefined') return;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(150, 150);
        container.appendChild(renderer.domElement);

        let geo;
        if(type === 'icosa') geo = new THREE.IcosahedronGeometry(1, 0);
        else if(type === 'octa') geo = new THREE.OctahedronGeometry(1, 0);
        else geo = new THREE.TorusKnotGeometry(0.6, 0.2, 64, 8);

        const mesh = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ color: '#3b82f6', wireframe: true }));
        scene.add(mesh);
        scene.add(new THREE.PointLight(0xffffff, 1).set(5, 5, 5));
        scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        camera.position.z = 3.5;

        const animate = () => {
            requestAnimationFrame(animate);
            mesh.rotation.y += 0.015; mesh.rotation.x += 0.01;
            renderer.render(scene, camera);
        };
        animate();
    };
    setupProduct3D('p3d-1', 'icosa');
    setupProduct3D('p3d-2', 'octa');
    setupProduct3D('p3d-3', 'knot');

    // 7. AI Image Parallax
    const aiImg = document.getElementById('ai-img');
    const aiContainer = document.querySelector('.ai-container');
    if(aiContainer && aiImg) {
        aiContainer.addEventListener('mousemove', (e) => {
            const rect = aiContainer.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(aiImg, { x: -5 + (x * 40), y: -5 + (y * 40), duration: 0.6 });
        });
        aiContainer.addEventListener('mouseleave', () => gsap.to(aiImg, { x: "-5%", y: "-5%", duration: 1 }));
    }

    // 8. GSAP Animations
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero-tag, .hero h1, .hero-desc", { opacity: 1, y: 0, stagger: 0.1, duration: 1 });
    document.querySelectorAll('.ai-container, .about-img-wrap, .project-item, .product-card').forEach(el => {
        gsap.from(el, { scrollTrigger: { trigger: el, start: "top 90%" }, y: 30, opacity: 0, duration: 0.8 });
    });

    // 9. Magnetic Effect
    document.querySelectorAll('.project-item, .product-card, .ai-container').forEach(p => {
        p.addEventListener('mousemove', (e) => {
            const rect = p.getBoundingClientRect();
            gsap.to(p, { x: (e.clientX - rect.left - rect.width/2) * 0.2, y: (e.clientY - rect.top - rect.height/2) * 0.2, duration: 0.3 });
        });
        p.addEventListener('mouseleave', () => gsap.to(p, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" }));
    });
});
