// ================= Sidebar Navigation Active State =================
const navItems = document.querySelectorAll(".sidebar li");

navItems.forEach(item => {
    item.addEventListener("click", () => {
        navItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    });
});

// ================= Button Click (Demo Action) =================
const workBtn = document.querySelector(".work-btn");

if (workBtn) {
    workBtn.addEventListener("click", () => {
        alert("Works section coming soon 🚀");
    });
}

// ================= Simple Page Load Animation =================
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});
