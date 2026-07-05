import './style.css'

const peserta = [];

document.querySelector('#app').innerHTML = `
<div class="container">

    <h1>Fun Walk 2026</h1>
    <p class="subtitle">Form Pendaftaran Peserta</p>

    <form id="registerForm">

        <label>Nama Lengkap</label>
        <input type="text" id="nama">

        <label>Nomor HP</label>
        <input type="text" id="hp">

        <label>Jenis Kelamin</label>
        <div class="radio-group">
            <label>
                <input type="radio" name="jk" value="Laki-laki" checked>
                Laki-laki
            </label>

            <label>
                <input type="radio" name="jk" value="Perempuan">
                Perempuan
            </label>
        </div>

        <label>Ukuran Kaos</label>
        <select id="kaos">
            <option>XS</option>
            <option>S</option>
            <option selected>M</option>
            <option>L</option>
            <option>XL</option>
            <option>XXL</option>
        </select>

        <label>Model Lengan</label>
        <div class="radio-group">
            <label>
                <input type="radio" name="lengan" value="Pendek" checked>
                Pendek
            </label>

            <label>
                <input type="radio" name="lengan" value="Panjang">
                Panjang
            </label>
        </div>

        <label>Status Pembayaran</label>
        <select id="bayar">
            <option>Belum Bayar</option>
            <option>DP</option>
            <option>Lunas</option>
        </select>

        <label>Catatan</label>
        <textarea id="catatan"></textarea>

        <button type="submit">
            SIMPAN
        </button>

    </form>

</div>
<hr>

<h2>Daftar Peserta</h2>

<table id="pesertaTable">
    <thead>
        <tr>
            <th>No</th>
            <th>Nama</th>
            <th>No HP</th>
            <th>JK</th>
            <th>Kaos</th>
            <th>Status</th>
        </tr>
    </thead>

    <tbody>

    </tbody>
</table>
`


// Function Submit V1
// const form = document.querySelector("#registerForm");

// form.addEventListener("submit", function(event){

//     event.preventDefault();

//     console.log("Form berhasil disubmit");

// });

// Function Submit V2
const form = document.querySelector("#registerForm");

// Function Tombol SIMPAN
form.addEventListener("submit", function(event){

    event.preventDefault();

    const nama = document.querySelector("#nama").value;
    const hp = document.querySelector("#hp").value;
    const kaos = document.querySelector("#kaos").value;
    const bayar = document.querySelector("#bayar").value;
    const catatan = document.querySelector("#catatan").value;

    const jk = document.querySelector('input[name="jk"]:checked').value;

    const lengan = document.querySelector('input[name="lengan"]:checked').value;

  
    const dataPeserta = {
      nama,
      hp,
      jk,
      kaos,
      lengan,
      bayar,
      catatan
    };

    console.log(nama);
    console.log(hp);
    console.log(jk);
    console.log(kaos);
    console.log(lengan);
    console.log(bayar);
    console.log(catatan);

    // Function untuk menambahkan data ke tabel
    peserta.push(dataPeserta);

    // Tampilkan data peserta di console
    console.log(peserta);

    renderTable();

    // Function untuk menghapus data
    // form.reset();

});


function renderTable() {

    const tbody = document.querySelector("#pesertaTable tbody");

    tbody.innerHTML = "";

    peserta.forEach((item, index) => {

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.hp}</td>
                <td>${item.jk}</td>
                <td>${item.kaos}</td>
                <td>${item.bayar}</td>
            </tr>
        `;

    });

}