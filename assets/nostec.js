// =====================================================================
// Nostec · funciones del portafolio (inicio y paginas de proyecto)
// Cada bloque revisa si su elemento existe, asi que el mismo archivo
// sirve para todas las paginas.
// =====================================================================

// Enlaces viejos del inicio (#placa-cnc, #gasshield...) -> paginas nuevas.
// Asi siguen funcionando los enlaces que ya se compartieron.
(function enlacesViejos() {
  if (document.body.dataset.pagina !== "inicio") return;
  const VIEJOS = {
    "placa-cnc": "nst-cpb48/",
    "frc32": "nst-frc32/",
    "gasshield": "02-gasshield-5lp/",
    "v1": "02-gasshield-5lp/#v1",
    "v2": "02-gasshield-5lp/#v2",
    "destacado": "#propios",
    "proyectos": "#encargos",
    "equipo": "#universidad",
  };
  function revisar() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (VIEJOS[id]) location.replace(VIEJOS[id]);
  }
  revisar();
  window.addEventListener("hashchange", revisar);
})();

// Indice de la pagina de proyecto: marca la seccion que se esta leyendo.
// En celular el indice empieza cerrado y se abre al tocar "Contenido".
(function indice() {
  const toc = document.querySelector(".toc");
  if (!toc) return;
  const ancho = window.matchMedia("(min-width: 981px)");
  const resumen = toc.querySelector("summary");
  function ajustar() { toc.open = ancho.matches; }
  ajustar();
  if (ancho.addEventListener) ancho.addEventListener("change", ajustar);
  if (resumen) resumen.addEventListener("click", (e) => { if (ancho.matches) e.preventDefault(); });
  toc.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { if (!ancho.matches) toc.open = false; }));

  const links = Array.from(toc.querySelectorAll("a[href^='#']"));
  const secs = links.map((a) => document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))));
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = secs.indexOf(e.target);
      links.forEach((a, j) => a.classList.toggle("on", i === j));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  secs.forEach((s) => s && io.observe(s));
})();

// Correo de contacto: se arma aqui para que los programas de spam no lo lean del codigo.
(function correo() {
  const caja = document.getElementById("mail");
  if (!caja) return;
  const dir = ["u20241220056", "usco.edu.co"].join("@");
  const a = document.getElementById("mailAddr");
  const b = document.getElementById("btnCopy");
  a.textContent = dir;
  a.href = "mailto:" + dir;
  caja.hidden = false;
  b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(dir); b.textContent = "Copiado"; }
    catch (e) {
      const r = document.createRange(); r.selectNodeContents(a);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      b.textContent = "Selecciónalo y cópialo";
    }
    setTimeout(() => { b.textContent = "Copiar correo"; }, 2000);
  });
})();
