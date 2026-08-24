import { DomBuilder } from "./DomBuilder.js";


export class Functionals extends DomBuilder {
  constructor(finderService) {
    super();
    this.finder = finderService;
    this.currentPage = 1;
    this.totalPages = 1;
    this.currentQuery = "";
    this.debounceTimer = null;

    this.moviesGrid = document.createElement("div");
    this.moviesGrid.classList.add("movies-grid");
  }

  setupSearchListeners() {
    this.btmFinder.addEventListener("click", () => {
      this.currentPage = 1;
      this.handleSearch();
    });

    this.input.addEventListener("input", () => {
      clearTimeout(this.debounceTimer);

      this.debounceTimer = setTimeout(() => {
        const query = this.input.value.trim();

        if (!query) {
          this.moviesGrid.innerHTML = "";
          this.paginationContainer.innerHTML = "";
          return;
        }

        this.currentPage = 1;
        this.handleSearch();
      }, 500);
    });
  }
  async handleSearch() {
    const query = this.input.value.trim();
    if (!query) return;

    this.currentQuery = query;
    this.moviesGrid.innerHTML = "";
    this.paginationContainer.innerHTML = "";


    const response = await this.finder.getRequestToApi(this.currentQuery, this.currentPage);

    if (response && response.Response !== "False") {
      this.totalPages = Math.ceil(parseInt(response.totalResults) / 12);
      this.renderMovies(response.Search);
      this.renderPagination();
    } else {
      this.moviesGrid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #94a3b8;'>Фільми не знайдені</p>";
    }
  }

  renderMovies(movies) {
    this.moviesGrid.innerHTML = "";

    movies.forEach((e) => {
      const filmCard = document.createElement("div");
      filmCard.classList.add("movie-card");

      const img = document.createElement("img");
      img.classList.add("movie-card-img");
      img.src = e.Poster !== "N/A" ? e.Poster : "https://via.placeholder.com/300x450?text=No+Poster";
      img.alt = e.Title;

      const title = document.createElement("h3");
      title.classList.add("movie-card-title");
      title.textContent = e.Title;
      const metaInfo = document.createElement("div");
      metaInfo.classList.add("movie-card-meta");

      const year = document.createElement("span");
      year.classList.add("movie-card-year");
      year.textContent = e.Year;

      const type = document.createElement("span");
      type.classList.add("movie-card-type");
      type.textContent = e.Type;

      metaInfo.appendChild(year);
      metaInfo.appendChild(type);

      filmCard.appendChild(img);
      filmCard.appendChild(title);
      filmCard.appendChild(metaInfo);

      this.moviesGrid.appendChild(filmCard);
    });

    if (!this.containers[1].contains(this.moviesGrid)) {
      this.containers[1].insertBefore(this.moviesGrid, this.paginationContainer);
    }
  }

  renderPagination() {
    this.paginationContainer.innerHTML = "";
    if (this.totalPages <= 1) return;

    const prevBtn = document.createElement("button");
    prevBtn.textContent = "« Попередня";
    prevBtn.classList.add("page-btn");
    prevBtn.disabled = this.currentPage === 1;
    prevBtn.addEventListener("click", () => this.changePage(this.currentPage - 1));
    this.paginationContainer.appendChild(prevBtn);

    let startPage = Math.max(1, this.currentPage - 3);
    let endPage = Math.min(this.totalPages, startPage + 6);

    if (endPage - startPage < 6) {
      startPage = Math.max(1, endPage - 6);
    }

    for (let i = startPage; i <= endPage; i++) {
      const pageBtn = document.createElement("button");
      pageBtn.textContent = i;
      pageBtn.classList.add("page-btn");

      if (i === this.currentPage) {
        pageBtn.classList.add("active");
      }

      pageBtn.addEventListener("click", () => this.changePage(i));
      this.paginationContainer.appendChild(pageBtn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.textContent = "Наступна »";
    nextBtn.classList.add("page-btn");
    nextBtn.disabled = this.currentPage === this.totalPages;
    nextBtn.addEventListener("click", () => this.changePage(this.currentPage + 1));
    this.paginationContainer.appendChild(nextBtn);
  }

  async changePage(newPage) {
    if (newPage < 1 || newPage > this.totalPages) return;
    this.currentPage = newPage;

    const response = await this.finder.getRequestToApi(this.currentQuery, this.currentPage);
    if (response && response.Search) {
      this.renderMovies(response.Search);
      this.renderPagination();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async init() {
    await super.init();
    this.setupSearchListeners();
    this.input.value = "Batman";
    this.handleSearch();
  }
}