document.addEventListener("DOMContentLoaded", () => {
  console.log("ConectaNews carregado com sucesso!");

  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.style.textDecoration = "underline";
      link.style.color = "#003399";
    }
  });

  document.body.style.opacity = 0;
  document.body.style.transition = "opacity 0.6s ease-in-out";
  setTimeout(() => (document.body.style.opacity = 1), 100);

  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
      card.style.transform = "translateY(-5px)";
      card.style.boxShadow = "0px 8px 18px rgba(0, 0, 0, 0.35)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
      card.style.boxShadow = "0px 4px 10px rgba(0, 0, 0, 0.25)";
    });
  });

  const backToTop = document.createElement("button");
  backToTop.innerHTML = "↑";
  backToTop.setAttribute("id", "backToTopBtn");
  Object.assign(backToTop.style, {
    position: "fixed",
    bottom: "25px",
    right: "25px",
    backgroundColor: "#001a4d",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "45px",
    height: "45px",
    fontSize: "1.2rem",
    cursor: "pointer",
    display: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    zIndex: 1000
  });
  document.body.appendChild(backToTop);

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  backToTop.style.bottom = window.innerWidth < 576 ? "60px" : "25px";
  window.addEventListener("resize", () => {
    backToTop.style.bottom = window.innerWidth < 576 ? "60px" : "25px";
  });

  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 250 ? "block" : "none";
  });

  const headers = document.querySelectorAll("h1, h2, h3");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.3 });

  headers.forEach(h => {
    h.style.opacity = 0;
    h.style.transform = "translateY(20px)";
    h.style.transition = "all 0.6s ease";
    observer.observe(h);
  });
});

if (window.location.pathname.includes("search.html")) {
  const input = document.getElementById("searchInput");
  const form = document.getElementById("searchForm");
  const results = document.getElementById("searchResults");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const termo = input.value.toLowerCase().trim();
    results.innerHTML = "";

    if (!termo) {
      results.innerHTML = `<p class="text-center text-white">Digite algo para buscar:</p>`;
      return;
    }

    const normalize = (s) => s.normalize && s.normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const termoNorm = normalize ? normalize(termo) : termo;

    const categorias = ['politica', 'economia', 'tecnologia'];
    if (categorias.includes(termoNorm)) {
      window.location.href = `category-${termoNorm}.html`;
      return;
    }

    const encontrados = noticias.filter(n =>
      n.titulo.toLowerCase().includes(termo) ||
      n.categoria.toLowerCase().includes(termo) ||
      n.descricao.toLowerCase().includes(termo)
    );

    const uniqueLinks = [...new Set(encontrados.map(n => n.link))];
    if (encontrados.length > 0 && uniqueLinks.length === 1) {
      window.location.href = uniqueLinks[0];
      return;
    }

    if (encontrados.length === 0) {
      results.innerHTML = `<p class="text-center text-white">Nenhum resultado encontrado.</p>`;
      return;
    }

    encontrados.forEach(n => {
      const card = document.createElement("div");
      card.className = "col-md-4 mb-4";
      // encontra o índice original da notícia para construir o link para article.html?id=<index>
      const originalIndex = noticias.findIndex(x => x === n);
      const articleHref = originalIndex >= 0 ? `article.html?id=${originalIndex}` : n.link;
      card.innerHTML = `
        <div class="card">
          <img src="${n.imagem}" class="card-img-top" alt="${n.titulo}">
          <div class="card-body">
            <h5 class="card-title">${n.titulo}</h5>
            <p class="card-text">${n.descricao}</p>
            <a href="${articleHref}" class="btn btn-primary">Ver notícia</a>
          </div>
        </div>`;
      results.appendChild(card);
    });
  });
}
