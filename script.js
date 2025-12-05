// Navigatsiya menyusi scroll qilinganda yopilib ochilishi
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Scroll pastga qilinganda navbar yashiriladi
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.classList.add('hidden');
    } else {
        navbar.classList.remove('hidden');
    }
    
    lastScroll = currentScroll;
});

// Hamburger menyu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Menyu linklariga bosilganda menyu yopiladi
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Typing animatsiya - Hero matnlari
const typingText = document.getElementById('typingText');
const heroSubtitle = document.getElementById('heroSubtitle');
const heroDescription = document.getElementById('heroDescription');

// Yoziladigan matnlar
const texts = [
    'Salom, men Botirova Mavluda',
    'Men Shirinliklar Pishirish Mutaxassisi',
    'Men Disertlar Yarataman'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        // Matn o'chirilmoqda
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // O'chirish tezroq
    } else {
        // Matn yozilmoqda
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100; // Yozish normal tezlikda
    }
    
    // Matn to'liq yozilganda
    if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 2000; // 2 soniya kutadi
        isDeleting = true;
    }
    // Matn to'liq o'chirilganda
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length; // Keyingi matnga o'tadi
        typingSpeed = 500; // Yangi matn boshlanishidan oldin kutadi
    }
    
    setTimeout(typeText, typingSpeed);
}

// Typing animatsiyani boshlash
setTimeout(() => {
    typeText();
}, 1000);

// Portfolio kartalariga hover animatsiya
const portfolioCards = document.querySelectorAll('.portfolio-card');

portfolioCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Aloqa formasi
const contactForm = document.getElementById('contactForm');

// Telegram Bot sozlamalari
const BOT_TOKEN = '8478445113:AAEaxn5XYCwgxxvOWfHbSJwHVew4KTyIFfk';
const CHAT_ID = '8478445113';

// Backend server URL (agar server ishlamoqda bo'lsa)
// Local development: 'http://localhost:3000'
// Production: o'z server manzilingiz
const BACKEND_URL = 'http://localhost:3000'; // O'zgartiring

// Telegram API URL (to'g'ridan-to'g'ri - CORS muammosi bo'lishi mumkin)
const TELEGRAM_API_URL = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Forma ma'lumotlarini olish
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Bo'sh maydonlarni tekshirish
    if (!name || !email || !message) {
        alert('❌ Iltimos, barcha maydonlarni to\'ldiring!');
        return;
    }
    
    // Submit tugmasini o'chirib qo'yish (takroriy yuborishdan saqlash)
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Yuborilmoqda...';
    
    // Telegram xabari formatlash
    const telegramMessage = `🆕 <b>Yangi Xabar</b>

👤 <b>Ism:</b> ${name}
📧 <b>Email:</b> ${email}
💬 <b>Xabar:</b>
${message}`;
    
    // Telegram API uchun so'rov tayyorlash
    const requestBody = {
        chat_id: CHAT_ID,
        text: telegramMessage,
        parse_mode: 'HTML'
    };
    
    try {
        // Yechim 1: Backend server orqali (tavsiya etiladi)
        // Avval backend server orqali urinib ko'ramiz
        let response;
        let useBackend = false;
        
        try {
            response = await fetch(`${BACKEND_URL}/send-message`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            });
            useBackend = true;
        } catch (backendError) {
            // Agar backend server ishlamasa, to'g'ridan-to'g'ri Telegram API ga so'rov yuborish
            console.log('Backend server ishlamayapti, to\'g\'ridan-to\'g\'ri Telegram API ga so\'rov yuborilmoqda...');
            response = await fetch(TELEGRAM_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });
        }
        
        if (response.ok) {
            const data = await response.json();
            
            if (useBackend) {
                // Backend server javobi
                if (data.success) {
                    alert('✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
                    contactForm.reset();
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                    return;
                } else {
                    throw new Error(data.error || 'Xatolik yuz berdi');
                }
            } else {
                // Telegram API javobi
                if (data.ok) {
                    alert('✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
                    contactForm.reset();
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                    return;
                } else {
                    throw new Error(data.description || 'Xatolik yuz berdi');
                }
            }
        } else {
            const errorData = await response.json().catch(() => ({ description: 'Server javob bermadi' }));
            throw new Error(errorData.error || errorData.description || 'Server javob bermadi');
        }
        
    } catch (error) {
        console.error('Xabar yuborishda xatolik:', error);
        
        // Xatolik xabarini ko'rsatish
        console.error('Xabar yuborishda xatolik:', error);
        
        // CORS yoki network xatoliklarini aniqlash
        const isCorsError = error.message.includes('CORS') || 
                           error.message.includes('Failed to fetch') || 
                           error.message.includes('NetworkError') ||
                           error.name === 'TypeError';
        
        if (isCorsError) {
            // CORS muammosi - Telegram havolasini ochish
            const telegramText = `🆕 Yangi Xabar\n\n👤 Ism: ${name}\n📧 Email: ${email}\n💬 Xabar:\n${message}`;
            const encodedText = encodeURIComponent(telegramText);
            
            const useTelegram = confirm(
                '❌ Browser xavfsizlik siyosati tufayli xabar to\'g\'ridan-to\'g\'ri yuborib bo\'lmaydi.\n\n' +
                '✅ Telegram orqali xabar yuborishni xohlaysizmi?\n\n' +
                '(Telegram ochiladi va siz xabarni yuborishingiz mumkin)'
            );
            
            if (useTelegram) {
                // Telegram botga to'g'ridan-to'g'ri xabar yuborish
                window.open(`https://t.me/Faust05_bot?start=message_${Date.now()}`, '_blank');
                
                // Yoki oddiy Telegram xabar
                setTimeout(() => {
                    window.open(`https://t.me/melonissa?text=${encodedText}`, '_blank');
                }, 500);
                
                alert('✅ Telegram ochildi. Xabaringizni yuboring!');
                contactForm.reset();
            } else {
                alert(
                    '❌ Xabar yuborib bo\'lmadi.\n\n' +
                    'Iltimos, quyidagi usullardan biri orqali bog\'laning:\n\n' +
                    '📱 Telegram: @melonissa\n' +
                    '📧 Email: botirova.mavludaoo5@gmail.com\n' +
                    '📞 Telefon: +998 90 208 75 04'
                );
            }
        } else {
            // Boshqa xatoliklar
            alert(
                '❌ Xabar yuborishda xatolik yuz berdi.\n\n' +
                'Xatolik: ' + error.message + '\n\n' +
                'Iltimos, qayta urinib ko\'ring yoki to\'g\'ridan-to\'g\'ri Telegram orqali bog\'laning: @melonissa'
            );
        }
    } finally {
        // Submit tugmasini qayta yoqish
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
});

// Scroll animatsiyalari - bo'limlar ko'rinayotganda animatsiya
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Barcha bo'limlarni kuzatish
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Smooth scroll navigatsiya linklari uchun
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Navbar balandligini hisobga olish
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll ko'rsatkichini yashirish
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
    } else {
        scrollIndicator.style.opacity = '1';
    }
});

// Navbar fonini o'zgartirish scroll qilinganda
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
});


