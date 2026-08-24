export class DomBuilder {
  constructor() {
    this.header = document.createElement("header");
    this.main = document.createElement("main");

    this.inputContainer = document.createElement("div");
    this.btmFinder = document.createElement("button");
    this.input = document.createElement("input");
    this.paginationContainer = document.createElement("div");

    this.containers = [];
  }

  Mainlayout() {
    document.body.appendChild(this.header);
    document.body.appendChild(this.main);

    [this.header, this.main].forEach((section) => {
      const container = document.createElement("div");
      section.appendChild(container);
      this.containers.push(container);
    });

    this.containers[1].appendChild(this.paginationContainer);
  }

  HeaderContent() {
    const h1 = document.createElement("h1");
    h1.textContent = "Film Finder";
    h1.classList.add("header-title");
    this.containers[0].appendChild(h1);

    this.btmFinder.textContent = "Search";
    this.input.type = "text";
    this.input.placeholder = "Search for a movie...";

    this.inputContainer.appendChild(this.input);
    this.inputContainer.appendChild(this.btmFinder);
    this.containers[0].appendChild(this.inputContainer);
  }

  fullStyleList() {
    this.header.classList.add("header");
    this.main.classList.add("main");
    this.inputContainer.classList.add("input-container");
    this.btmFinder.classList.add("finder-btn");
    this.input.classList.add("input");
    this.paginationContainer.classList.add("pagination-container");

    this.containers.forEach((container) => {
      container.classList.add("container");
    });
  }

  CreateStyle() {
    const style = document.createElement("style");
    style.textContent = `
    body {
      padding: 0;
      margin: 0;
      box-sizing: border-box;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: #f8fafc;
      min-height: 100vh;
    }

    .container {
      max-width: 1280px;
      width: 100%;
      margin: 0 auto;
    }

    .movies-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 2rem;
      width: 100%;
    }

    .main .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2.5rem;
      padding: 3rem 1rem;
    }

.movie-card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 1rem;
  box-sizing: border-box;
  font-size: 0.875rem;
  color: #94a3b8;
  margin-top: auto;
}

.movie-card-year {
  font-weight: 600;
}

.movie-card-type {
  text-transform: uppercase;
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 0.75rem;
}

.movie-card {
  background: rgba(30, 41, 59, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(8px);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%; 
}

    .movie-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 15px 35px rgba(99, 102, 241, 0.25);
    }

    .movie-card-img {
      width: 100%;
      height: 380px;
      object-fit: cover;
    }

.movie-card-title {
  margin: 1.2rem 1rem 0.5rem 1rem;
  font-size: 1.25rem;
  font-weight: 700;
  text-align: center;
  background: linear-gradient(135deg, #a5b4fc 0%, #c084fc 50%, #6366f1 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.3;
}

    .header {
      width: 100%;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .header .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
      padding: 2.5rem 1rem;
    }

    .header-title {
      margin: 0;
      font-size: 2.8rem;
      font-weight: 800;
      background: linear-gradient(135deg, #a5b4fc 0%, #c084fc 50%, #6366f1 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .input-container {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      max-width: 500px;
    }

    .input {
      flex: 1;
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 14px 18px;
      color: #f8fafc;
      font-size: 1rem;
      outline: none;
    }

    .finder-btn {
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: #ffffff;
      border: none;
      border-radius: 12px;
      padding: 14px 28px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
    }

    .pagination-container {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 1rem;
    }

    .page-btn {
      background: rgba(30, 41, 59, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #f8fafc;
      padding: 8px 14px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .page-btn:hover:not(:disabled) {
      background: #6366f1;
      border-color: #6366f1;
    }

    .page-btn.active {
      background: #6366f1;
      border-color: #818cf8;
      box-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
    }

    .page-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  `;
    document.head.appendChild(style);
  }

  async init() {
    this.Mainlayout();
    this.HeaderContent();
    this.fullStyleList();
    this.CreateStyle();
  }
}