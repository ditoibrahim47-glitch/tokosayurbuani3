// Data Keranjang
let cart = [];

// Elemen DOM Keranjang
const btnKeranjangNav = document.getElementById("btn-keranjang-nav");
const cartOverlay = document.getElementById("cart-overlay");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCartBtn = document.getElementById("close-cart");
const cartBadge = document.getElementById("cart-badge");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalPrice = document.getElementById("cart-total-price");
const btnCheckout = document.getElementById("btn-checkout");
const pesanCheckoutSukses = document.getElementById("pesan-checkout-sukses");

// Format Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Buka / Tutup Keranjang
function toggleCart() {
    cartSidebar.classList.toggle("active");
    cartOverlay.classList.toggle("active");
}

btnKeranjangNav.addEventListener("click", toggleCart);
closeCartBtn.addEventListener("click", toggleCart);
cartOverlay.addEventListener("click", toggleCart);

// Fitur Tambah ke Keranjang
const semuaTombol = document.querySelectorAll(".btn-tambah");

semuaTombol.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const nama = tombol.getAttribute("data-nama");
        const harga = parseInt(tombol.getAttribute("data-harga"));

        // Tambah ke array cart
        const existingItem = cart.find(item => item.nama === nama);
        if (existingItem) {
            existingItem.jumlah += 1;
        } else {
            cart.push({ nama: nama, harga: harga, jumlah: 1 });
        }

        updateCartUI();

        // Efek Tombol
        tombol.textContent = "✅ ditambahkan";
        setTimeout(function() {
            tombol.textContent = "+ Tambah";
        }, 1500);
    });
});

// Hapus dari keranjang
window.hapusItem = function(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Render isi keranjang
function updateCartUI() {
    // Update badge
    const totalItems = cart.reduce((total, item) => total + item.jumlah, 0);
    cartBadge.textContent = totalItems;

    // Kosongkan container
    cartItemsContainer.innerHTML = '';
    
    // Sembunyikan pesan sukses jika sedang tampil
    pesanCheckoutSukses.style.display = "none";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Keranjang masih kosong.</p>';
        cartTotalPrice.textContent = 'Rp 0';
        btnCheckout.style.display = 'none';
        return;
    }

    btnCheckout.style.display = 'block';

    let totalHarga = 0;

    cart.forEach((item, index) => {
        totalHarga += item.harga * item.jumlah;

        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <div class="cart-item-info">
                <span class="cart-item-title">${item.nama} (x${item.jumlah})</span>
                <span class="cart-item-price">${formatRupiah(item.harga * item.jumlah)}</span>
            </div>
            <div class="cart-item-actions">
                <button class="btn-remove-item" onclick="hapusItem(${index})">Hapus</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalPrice.textContent = formatRupiah(totalHarga);
}

// Fitur Checkout
btnCheckout.addEventListener("click", function() {
    if(cart.length > 0) {
        // Tampilkan pesan sukses
        pesanCheckoutSukses.style.display = "block";
        btnCheckout.style.display = "none";
        
        // Kosongkan keranjang
        cart = [];
        
        // Update UI keranjang setelah beberapa detik (biar user baca pesan dulu)
        setTimeout(() => {
            updateCartUI();
        }, 3000);
    }
});

// Fitur kirim pesan sukses (Kontak)
const formKontak = document.getElementById("form-kontak");
const pesanSukses = document.getElementById("pesan-sukses");

if (formKontak) {
    formKontak.addEventListener("submit", function (event){
        event.preventDefault();
        pesanSukses.style.display = "block";
        formKontak.reset();

        setTimeout(function(){
            pesanSukses.style.display = "none";
        }, 2000);
    });
}
