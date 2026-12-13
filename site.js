// Menu sur téléphone et flèches des rails de chansons.
document.addEventListener("DOMContentLoaded", () => {
  const bouton = document.querySelector(".menu-bouton");
  const menu = document.getElementById("menu");
  if (bouton && menu) {
    bouton.addEventListener("click", () => {
      const ouvert = menu.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", String(ouvert));
    });
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("ouvert");
        bouton.setAttribute("aria-expanded", "false");
      })
    );
  }
  document.querySelectorAll(".fleche").forEach((f) =>
    f.addEventListener("click", () => {
      const rail = document.getElementById(f.dataset.rail);
      if (rail) rail.scrollBy({ left: Number(f.dataset.sens) * 624, behavior: "smooth" });
    })
  );
});
