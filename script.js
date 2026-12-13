// 1. Buka-tutup menu di HP
var menu = document.getElementById("menu");
document.getElementById("tombolMenu").onclick = function () {
  menu.classList.toggle("buka");
};
menu.onclick = function () { menu.classList.remove("buka"); };

// 2. Klik lensa = efek jepret (kilat putih)
var flash = document.getElementById("flash");
document.getElementById("lensa").onclick = function () {
  flash.classList.add("nyala");
  setTimeout(function () { flash.classList.remove("nyala"); }, 60);
};

// 3. Filter proyek
var tombol = document.querySelectorAll(".filter button");
var proyek = document.querySelectorAll(".proyek");
tombol.forEach(function (btn) {
  btn.onclick = function () {
    tombol.forEach(function (b) { b.classList.remove("aktif"); });
    btn.classList.add("aktif");
    var pilih = btn.dataset.kategori;
    proyek.forEach(function (p) {
      p.style.display = (pilih === "semua" || p.dataset.kategori === pilih) ? "" : "none";
    });
  };
});

// 4. Tahun otomatis di footer
document.getElementById("tahun").textContent = new Date().getFullYear();
