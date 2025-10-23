const form = document.getElementById("absenForm");
const tableBody = document.querySelector("#absenTable tbody");
const hapusSemuaBtn = document.getElementById("hapusSemua");

let dataAbsen = JSON.parse(localStorage.getItem("dataAbsen")) || [];

// Menampilkan data awal
renderTabel();

// Event: Simpan Absen
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const kelas = document.getElementById("kelas").value;
    const keterangan = document.getElementById("keterangan").value;
    const tanggal = new Date().toLocaleDateString("id-ID");

    if (!nama || !kelas || !keterangan) {
        alert("Harap isi semua data!");
        return;
    }

    const absen = { nama, kelas, keterangan, tanggal };
    dataAbsen.push(absen);
    localStorage.setItem("dataAbsen", JSON.stringify(dataAbsen));

    form.reset();
    renderTabel();
});

// Fungsi render tabel
function renderTabel() {
    tableBody.innerHTML = "";

    dataAbsen.forEach((item, index) => {
        const row = `
        <tr>
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.kelas}</td>
            <td>${item.keterangan}</td>
            <td>${item.tanggal}</td>
            <td><button class="hapus" onclick="hapusData(${index})">Hapus</button></td>
        </tr>
        `;
        tableBody.insertAdjacentHTML("beforeend", row);
    });
}

// Hapus satu data
function hapusData(index) {
    if (confirm("Yakin ingin menghapus data ini?")) {
        dataAbsen.splice(index, 1);
        localStorage.setItem("dataAbsen", JSON.stringify(dataAbsen));
        renderTabel();
    }
}

// Hapus semua data
hapusSemuaBtn.addEventListener("click", () => {
    if (confirm("Yakin ingin menghapus semua data absen?")) {
        dataAbsen = [];
        localStorage.removeItem("dataAbsen");
        renderTabel();
    }
});
