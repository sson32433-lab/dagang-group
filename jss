
const produk = [
    {
        nama: "Piscok Keju",
        harga: 10000,
        kategori: "Makanan",
        gambar: "https://placehold.co/400x250?text=Piscok+Keju"
    },
    {
        nama: "Keripik Pisang",
        harga: 15000,
        kategori: "Makanan",
        gambar: "https://placehold.co/400x250?text=Keripik+Pisang"
    },
    {
        nama: "Es Teh Jumbo",
        harga: 5000,
        kategori: "Minuman",
        gambar: "https://placehold.co/400x250?text=Es+Teh"
    },
    {
        nama: "Kerajinan Tangan",
        harga: 25000,
        kategori: "Kerajinan",
        gambar: "https://placehold.co/400x250?text=Kerajinan"
    }
];

let keranjang = [];

function tampilProduk(data = produk) {
    const daftar = document.getElementById("daftarProduk");

    daftar.innerHTML = data.map((item, index) => `
        <div class="card">
            <img src="${item.gambar}" alt="${item.nama}">
            <h3>${item.nama}</h3>
            <p>${item.kategori}</p>
            <p class="harga">Rp${item.harga.toLocaleString("id-ID")}</p>
            <button onclick="tambahKeranjang('${item.nama}')">
                + Keranjang
            </button>
        </div>
    `).join("");
}

function tambahKeranjang(nama) {
    keranjang.push(nama);
    document.getElementById("jumlah").innerText =
        keranjang.length;

    alert(nama + " berhasil ditambahkan!");
}

function lihatKeranjang() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let daftar = keranjang.join("\n");
    let pesan = "Halo, saya ingin memesan:\n" + daftar;

    let nomor = "6281234567890";

    window.open(
        "https://wa.me/" + nomor +
        "?text=" + encodeURIComponent(pesan),
        "_blank"
    );
}

function cariProduk() {
    let keyword = document.getElementById("cari")
        .value.toLowerCase();

    let hasil = produk.filter(item =>
        item.nama.toLowerCase().includes(keyword)
    );

    tampilProduk(hasil);
}

function filterProduk(kategori) {
    if (kategori === "Semua") {
        tampilProduk();
    } else {
        let hasil = produk.filter(item =>
            item.kategori === kategori
        );

        tampilProduk(hasil);
    }
}

tampilProduk();
