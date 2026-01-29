const btn = document.getElementById("btn");
const pesan = document.getElementById("pesan");

btn.addEventListener("click", () => {
    pesan.textContent = "Terima kasih sudah melihat portofolio saya 🚀";
});

// Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
// Loading intro 2 detik
window.addEventListener("load", () => {
    const loading = document.getElementById("loading");

    setTimeout(() => {
        loading.classList.add("hide-loading");
    }, 2000);
});
