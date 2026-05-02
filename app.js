/* =========================================
   ANUXSTORE PREMIUM - ORIGINAL CODE (FIXED)
   ========================================= */

let sedangProses = false;
let gameAktif = "";

const games = [
    { name: "Mobile Legends", image: "https://i.postimg.cc/CLgGQCv3/Screenshot-20260429-181227.jpg", status: "aktif" },
    { name: "Free Fire", image: "https://i.postimg.cc/prKwCQ0m/Screenshot-20260429-181202.jpg", status: "aktif" },
    { name: "Honor of Kings", image: "https://i.postimg.cc/R0FQTMP0/Screenshot-20260429-181255.jpg", status: "soon" },
    { name: "Roblox", image: "https://i.postimg.cc/cL7QWvzf/Screenshot-20260429-181358.jpg", status: "soon" },
    { name: "PUBG Mobile", image: "https://i.postimg.cc/gJ2yNGNw/Screenshot-20260429-181514.jpg", status: "soon" },
    { name: "Blood Strike", image: "https://i.postimg.cc/9MspMvY1/Screenshot-20260429-181328.jpg", status: "soon" }
];

const dataProduk = {
    'Mobile Legends': {
        'diamond': [
            { id: 1, nama: '5 Diamonds', harga: 'Rp 1.000', img: 'https://i.postimg.cc/7Z1yptGw/pngtree-diamond-logo-template-png-image-4843277-removebg-preview.png' },
            { id: 5, nama: '85 Diamonds', harga: 'Rp 22.500', img: 'https://i.postimg.cc/5GzXyBy/dm.png' }
        ],
        'WDP': [{ id: 13, nama: 'WDP (Weekly)', harga: 'Rp 28.500', img: 'https://i.postimg.cc/fLcRz7b3/ec9dd32c001ab51f4637a6d56b0e22e1.jpg' }]
    },
    'Free Fire': {
        'diamond': [
            { id: 101, nama: '5 Diamonds', harga: 'Rp 800', img: 'https://i.postimg.cc/7Z1yptGw/pngtree-diamond-logo-template-png-image-4843277-removebg-preview.png' },
            { id: 104, nama: '70 Diamonds', harga: 'Rp 9.500', img: 'https://i.postimg.cc/7Z1yptGw/pngtree-diamond-logo-template-png-image-4843277-removebg-preview.png' }
        ],
        'membership': [
            { id: 106, nama: 'Member Mingguan', harga: 'Rp 29.000', img: 'https://i.postimg.cc/7Z1yptGw/pngtree-diamond-logo-template-png-image-4843277-removebg-preview.png' }
        ]
    }
};

// FIREBASE
const firebaseConfig = { apiKey: "AIzaSyD15M_wI59dDd4MekojICRd6jRu87mSS2M", authDomain: "anux-store.firebaseapp.com", databaseURL: "https://anux-store-default-rtdb.asia-southeast1.firebasedatabase.app", projectId: "anux-store" };
if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
const database = firebase.database();

function renderGame() {
    const container = document.getElementById('grid-game-container');
    if (!container) return;
    container.innerHTML = ""; 
    games.forEach(game => {
        const card = document.createElement('div');
        const isSoon = game.status !== 'aktif';
        card.className = `game-card ${isSoon ? 'coming-soon' : ''}`;
        card.onclick = function() {
            if (isSoon) { customAlert("SABAR DEK, MAINTENANCE! 🛠️🗿"); return; }
            if (card.classList.contains('pencet-sekali')) {
                card.classList.remove('pencet-sekali');
                bukaDetail(game.name);
            } else {
                document.querySelectorAll('.game-card').forEach(c => c.classList.remove('pencet-sekali'));
                card.classList.add('pencet-sekali');
                if (navigator.vibrate) navigator.vibrate(50);
                setTimeout(() => { card.classList.remove('pencet-sekali'); }, 3000);
            }
        };
        card.innerHTML = `<div class="game-img"><img src="${game.image}"></div><p>${game.name}</p>`;
        container.appendChild(card);
    });
}

function bukaDetail(namaGame) {
    gameAktif = namaGame;
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('detail-page').style.display = 'block';
    const g = games.find(item => item.name === namaGame);
    document.getElementById('logo-game-pilih').src = g.image;
    document.getElementById('title-game').innerText = namaGame;
    document.getElementById('userid').value = "";
    const zid = document.getElementById('zoneid');
    if(zid) zid.style.display = (namaGame === 'Mobile Legends') ? 'block' : 'none';
    renderTabs(namaGame);
    window.scrollTo(0, 0);
}

function renderTabs(namaGame) {
    const tabCont = document.querySelector('.tab-container-voca');
    const kategori = Object.keys(dataProduk[namaGame] || {});
    tabCont.innerHTML = "";
    kategori.forEach((kat, i) => {
        const t = document.createElement('div');
        t.className = `tab-item ${i === 0 ? 'active' : ''}`;
        t.innerText = kat.toUpperCase();
        t.onclick = () => switchTab(t, kat);
        tabCont.appendChild(t);
        if(i === 0) switchTab(t, kat);
    });
}

function switchTab(el, kat) {
    document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.querySelectorAll('.pay-price').forEach(p => p.innerText = "Rp 0");
    const cont = document.getElementById('container-nominal');
    cont.innerHTML = "";
    if (dataProduk[gameAktif] && dataProduk[gameAktif][kat]) {
        dataProduk[gameAktif][kat].forEach(item => {
            const card = document.createElement('div');
            card.className = 'nominal-card';
            card.onclick = () => {
                document.querySelectorAll('.nominal-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                document.querySelectorAll('.pay-price').forEach(p => p.innerText = item.harga);
            };
            card.innerHTML = `<div class="nominal-top"><p>${item.nama}</p></div><div class="nominal-curve"><img src="${item.img}"></div><div class="nominal-price"><span>${item.harga}</span></div>`;
            cont.appendChild(card);
        });
    }
}

function pilihPayment(el) {
    // Hapus semua class active dulu
    document.querySelectorAll('.payment-card').forEach(p => p.classList.remove('active'));
    
 // Tambahin active ke yang diklik
 el.classList.add('active');

 // Opsional: Kasih getar HP dikit biar pro
  if (navigator.vibrate) navigator.vibrate(15);
}

function prosesBeli() {
    const id = document.getElementById('userid').value;
    const nom = document.querySelector('.nominal-card.active');
    const pay = document.querySelector('.payment-card.active');
    
    if (!id || id.length < 5) { customAlert("ID HARUS VALID! 🗿"); return; }
    if (!nom || !pay) { customAlert("PILIH NOMINAL & METODE! 💎"); return; }

    const payName = pay.querySelector('p').innerText;
    const instrBox = document.getElementById('payment-instruction-box');
    const harga = nom.querySelector('.nominal-price span').innerText;

    // LOGIKA TAMPILIN QRIS ATAU DANA
    if (payName.includes("QRIS")) {
        instrBox.innerHTML = `
            <div style="background: white; padding: 10px; border-radius: 15px; border: 2px solid #3b82f6;">
                <img src="https://i.postimg.cc/FH0prWJc/Screenshot-20260501-191552-1.jpg" style="width: 100%; max-width: 200px; display: block; margin: 0 auto;">
                <p style="color: black; font-weight: bold; margin-top: 5px;">ANUXSTOREE - QRIS</p>
            </div>
            <p style="color: white; font-size: 12px; margin-top: 10px;">Silahkan Scan & Bayar: <b style="color: #3b82f6;">${harga}</b></p>
        `;
    } else {
        instrBox.innerHTML = `
            <div style="background: #0f172a; padding: 20px; border-radius: 15px; border: 1px dashed #3b82f6;">
                <p style="color: white;">Silahkan transfer ke nomor DANA:</p>
                <h2 style="color: #3b82f6; margin: 10px 0;">0856-5675-6955</h2>
                <p style="color: #94a3b8; font-size: 11px;">A/N ANUX STORE</p>
            </div>
        `;
    }

    document.getElementById('pay-name').innerText = "Metode: " + payName;
    document.getElementById('payment-step-page-bg').style.display = 'block';
    document.getElementById('payment-step-page').style.display = 'block';
}


function konfirmasiPembayaran() {
    if (sedangProses) return;
    const btnKonfirm = document.querySelector('#payment-step-page .btn-beli'); // <--- INI YG GUE FIX
    const id = document.getElementById('userid').value;
    const nom = document.querySelector('.nominal-card.active');
    const pay = document.querySelector('.payment-card.active');

    sedangProses = true;
    btnKonfirm.innerText = "MENGIRIM... 🚀";
    
    database.ref('transaksi').push({
        game: gameAktif, player_id: id, produk: nom.querySelector('p').innerText, 
        harga: nom.querySelector('.nominal-price span').innerText, metode: pay.querySelector('p').innerText, 
        status: "Pending", waktu: new Date().toLocaleString()
    }).then(() => {
        customAlert("PESANAN DITERIMA! ✅");
        setTimeout(() => { sedangProses = false; tutupHalamanBayar(); window.location.href = "https://link.dana.id/qr/085656756955"; }, 1500);
    }).catch(() => { sedangProses = false; btnKonfirm.innerText = "KONFIRMASI BAYAR"; });
}

function tutupHalamanBayar() {
    document.getElementById('payment-step-page').style.display = 'none';
    document.getElementById('payment-step-page-bg').style.display = 'none';
}

function kembaliKeHome() { document.getElementById('detail-page').style.display = 'none'; document.getElementById('home-page').style.display = 'block'; }

function customAlert(p) {
    const o = document.getElementById('notif-overlay');
    const r = document.getElementById('rekap-pesanan');
    if(o && r) { r.innerHTML = `<p>${p}</p>`; o.style.display = 'flex'; o.classList.add('aktif'); }
}

function tutupNotif() { document.getElementById('notif-overlay').style.display = 'none'; document.getElementById('notif-overlay').classList.remove('aktif'); }

function toggleMenu() {
    const s = document.getElementById('sidebar-menu');
    s.classList.toggle('active');
    document.getElementById('sidebar-overlay').style.display = s.classList.contains('active') ? 'block' : 'none';
}

window.onload = renderGame;
