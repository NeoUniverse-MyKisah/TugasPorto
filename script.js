// Token listrik belom bayar (darkmode)
const tombolTema = document.getElementById("tema-toggle");

const gantiTema = () => {
  const gelap = document.body.classList.toggle("dark");
  tombolTema.textContent = gelap ? "☀️ Light" : "🌙 Dark";
};

tombolTema.addEventListener("click", gantiTema);

// foorm
const form = document.querySelector("form");
const pesanKonfirmasi = document.getElementById("pesan-konfirmasi");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nama = document.getElementById("nama").value;
  pesanKonfirmasi.textContent = `Halo ${nama}, pesan Anda berhasil terkirim!`;
  form.reset();
});

// ooooohhh smooth scroolll
const linkNav = document.querySelectorAll("nav a");

linkNav.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});
