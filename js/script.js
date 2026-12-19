// search, keranjang dan hamburger
const hamburger = document.querySelector('#hamburger');
const navbarNav = document.querySelector('.navbar-nav');
const searchForm = document.querySelector('.search-form');
const search = document.querySelector('#search');
const searchBox = document.querySelector('#search-box');
const cartDrawer = document.querySelector('.cart-drawer');
const shoppingCart = document.querySelector('#shopping-cart');

if (hamburger && navbarNav) {
    hamburger.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation(); 
        cartDrawer?.classList.remove('active');
        searchForm?.classList.remove('active');
        navbarNav.classList.toggle('active');
    });
}

if (search && searchForm && searchBox) {
    search.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        cartDrawer?.classList.remove('active');
        navbarNav?.classList.remove('active');
        searchForm.classList.toggle('active');
        searchBox.focus();
    });
}

if (shoppingCart && cartDrawer) {
    shoppingCart.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        searchForm?.classList.remove('active');
        navbarNav?.classList.remove('active');
        cartDrawer.classList.toggle('active');
    });
}


document.addEventListener('click', function(e){
    if (hamburger && navbarNav && !navbarNav.contains(e.target) && !hamburger.contains(e.target)){
        navbarNav.classList.remove('active');
    }
    if (search && searchForm && !searchForm.contains(e.target) && !search.contains(e.target)){
        searchForm.classList.remove('active');
    }
    if (shoppingCart && cartDrawer && !cartDrawer.contains(e.target) && !shoppingCart.contains(e.target)){
        cartDrawer.classList.remove('active');
    }
});

// fetch produk dari data.json
const statusEl = document.querySelector('.status');
const menuRow  = document.querySelector('.row');
const rupiah   = n => new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0
}).format(n);

if (statusEl && menuRow) {
    async function muat() {
        statusEl.textContent = "Memuat...";
        try {
            const res = await fetch("js/data.json");
            if (!res.ok) throw new Error(res.status);
            const data = await res.json();
            const produk = Array.isArray(data) ? data : data.produk;

            if (!produk?.length) {
                statusEl.textContent = "belum ada produk.";
                return;
            }

            for (const p of produk) {
                const card = document.createElement('div');
                card.className = 'menu-card';
                card.innerHTML = `
                    <img src="${p.image}" alt="${p.name}">
                    <h3 class="menu-card-title">${p.name}</h3>
                    <p class="menu-card-price">${rupiah(p.price)}</p>`;
                menuRow.appendChild(card);
            }
            statusEl.textContent = "";
        } catch (err) {
            console.error(err);
            statusEl.textContent = "gagal memuat. coba lagi.";
        }
    }
    muat();
}

// validasi form
const form = document.querySelector("#contact-form");

if (form) {
    const inputNama  = document.querySelector("#nama");
    const inputEmail = document.querySelector("#email");
    const inputNomor = document.querySelector("#phone");
    const kotakNama  = document.querySelector("#error-name");
    const kotakEmail = document.querySelector("#error-email");
    const kotakNomor = document.querySelector("#error-phone");

    function periksaNama(input) {
        if (input === "") return "Nama wajib diisi!";
        if (input.length < 3) return "Nama minimal 3 huruf!";
        return "";
    }

    function periksaEmail(input) {
        if (input === "") return "Email wajib diisi!";
        if (!input.includes("@")) return "Email harus mengandung '@'";
        return "";
    }

    function periksaNomor(input) {
        if (input === "") return "Nomor wajib diisi!";
        return "";
    }

    function tampilkanError(input, kotak, pesan) {
        kotak.textContent = pesan;
        input.classList.toggle("invalid", pesan !== "");
    }

    form.addEventListener("submit", e => {
        e.preventDefault();
        const nama  = inputNama.value.trim();
        const email = inputEmail.value.trim();
        const phone = inputNomor.value.trim();

        const errorNama  = periksaNama(nama);
        const errorEmail = periksaEmail(email);
        const errorNomor = periksaNomor(phone);

        tampilkanError(inputNama, kotakNama, errorNama);
        tampilkanError(inputEmail, kotakEmail, errorEmail);
        tampilkanError(inputNomor, kotakNomor, errorNomor);

        if (errorNama || errorEmail || errorNomor) {
            if (errorNama) inputNama.focus();
            else if (errorEmail) inputEmail.focus();
            else inputNomor.focus();
            return;
        }
        form.reset();
        alert("Pesan terkirim! Terima kasih.");
    });
}

// sw
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('SW terdaftar:', reg.scope))
      .catch(err => console.error('Gagal SW:', err));
  });
}