import './style.css'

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
`