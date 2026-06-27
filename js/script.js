// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// ===== ORDER BUTTON =====
const orderBtns = document.querySelectorAll('.order');

orderBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const name = this.dataset.name;
        const price = Number(this.dataset.price).toLocaleString('id-ID');
        alert(`✅ Pesanan diterima!\n\nMenu: ${name}\nHarga: Rp ${price}\n\nTerima kasih sudah memesan di Kopi Kita ☕`);
    });
});

// ===== NAV LINK SMOOTH + CLOSE MOBILE =====
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            navMenu.classList.remove('active');
        }
    });
});

// ===== TOMBOL HERO "Lihat Menu" =====
document.querySelector('.btn')?.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
});