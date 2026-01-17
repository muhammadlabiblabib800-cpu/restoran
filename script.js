// ========== WEBSITE RESTORAN PEDAS MANTAP ==========
// Script utama untuk website restoran makanan pedas

document.addEventListener('DOMContentLoaded', function() {
    // ========== INISIALISASI AOS (ANIMASI SCROLL) ==========
    AOS.init({
        duration: 800,
        offset: 100,
        once: true,
        easing: 'ease-in-out'
    });
    
    // ========== TOGGLE NAVBAR MOBILE ==========
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Tutup navbar mobile saat klik link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // ========== NAVBAR STICKY ==========
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // ========== DARK MODE TOGGLE ==========
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Cek preferensi dark mode dari localStorage
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }
    
    darkModeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        // Simpan preferensi dark mode ke localStorage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    // ========== WHATSAPP BUTTON - FIX UNTUK SEMUA PERANGKAT ==========
    function setupWhatsAppButtons() {
        console.log('Mengatur tombol WhatsApp...');
        
        // Ambil nomor WhatsApp dari HTML
        const whatsappNumberElement = document.getElementById('whatsapp-number');
        if (!whatsappNumberElement) {
            console.error('Element whatsapp-number tidak ditemukan');
            return;
        }
        
        // Ambil nomor (format: 6283105817415)
        const whatsappNumber = whatsappNumberElement.textContent.trim();
        console.log('Nomor WhatsApp:', whatsappNumber);
        
        // Format pesan
        const message = "Halo Pedas Mantap! Saya ingin memesan makanan. Bisa tolong info menu yang tersedia?";
        const encodedMessage = encodeURIComponent(message);
        
        // Buat URL WhatsApp yang benar
        // Format: https://wa.me/6283105817415?text=pesan
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        console.log('URL WhatsApp:', whatsappUrl);
        
        // Tombol WhatsApp yang perlu diupdate
        const whatsappButtons = [
            document.getElementById('whatsapp-btn'),
            document.getElementById('whatsapp-float-btn')
        ];
        
        whatsappButtons.forEach(button => {
            if (button) {
                // Set href ke URL WhatsApp
                button.href = whatsappUrl;
                
                // Untuk mobile, coba buka aplikasi WhatsApp langsung
                button.addEventListener('click', function(e) {
                    // Cek apakah di perangkat mobile
                    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                    
                    if (isMobile) {
                        // Coba buka aplikasi WhatsApp
                        const appUrl = `whatsapp://send?phone=${whatsappNumber}&text=${encodedMessage}`;
                        
                        // Coba redirect ke aplikasi
                        window.location.href = appUrl;
                        
                        // Fallback setelah 0.5 detik jika aplikasi tidak terbuka
                        setTimeout(function() {
                            // Jika masih di halaman yang sama, buka versi web
                            if (window.location.href.indexOf('whatsapp://') === -1) {
                                window.open(whatsappUrl, '_blank');
                            }
                        }, 500);
                        
                        e.preventDefault();
                    } else {
                        // Untuk desktop, buka di tab baru
                        window.open(whatsappUrl, '_blank');
                        e.preventDefault();
                    }
                });
                
                console.log('Tombol WhatsApp diatur:', button.id);
            }
        });
    }
    
    // Jalankan setup WhatsApp
    setupWhatsAppButtons();
    
    // ========== FILTER MENU ==========
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Hapus class active dari semua button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Tambah class active ke button yang diklik
            this.classList.add('active');
            
            // Ambil filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter menu items
            menuItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    // Trigger animasi ulang
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 50);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // ========== FORM KONTAK ==========
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ambil nilai dari form
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Validasi sederhana
            if (!name || !email || !phone || !subject || !message) {
                alert('Mohon lengkapi semua field!');
                return;
            }
            
            // Validasi email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Mohon masukkan email yang valid!');
                return;
            }
            
            // Simulasi pengiriman form
            const formData = {
                name,
                email,
                phone,
                subject,
                message,
                timestamp: new Date().toISOString()
            };
            
            console.log('Data form dikirim:', formData);
            
            // Tampilkan pesan sukses
            alert('Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda segera.');
            
            // Reset form
            contactForm.reset();
            
            // Scroll ke atas form
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // ========== SMOOTH SCROLL UNTUK NAVBAR LINK ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Skip untuk link WhatsApp
        if (anchor.id.includes('whatsapp') || anchor.classList.contains('whatsapp-float')) {
            return;
        }
        
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== ANIMASI UNTUK MENU ITEMS ==========
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'var(--shadow)';
        });
    });
    
    // ========== TAMBAH EFEK AKTIF PADA NAV LINK SAAT SCROLL ==========
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // ========== LOG SAAT PAGE LOAD ==========
    console.log('Website Restoran Pedas Mantap telah dimuat dengan sukses!');
    console.log('Versi JavaScript: WhatsApp Mobile Fix');
});