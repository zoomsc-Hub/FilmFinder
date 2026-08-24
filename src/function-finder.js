class Finder {
  constructor(apiKey, baseUrl = "https://www.omdbapi.com/") {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  validationUrl(searchTerm, page = 1) {
    const urlObj = new URL(this.baseUrl);
    urlObj.searchParams.set("apikey", this.apiKey);
    urlObj.searchParams.set("s", searchTerm);
    urlObj.searchParams.set("page", page);

    return urlObj.toString();
  }

  async getRequestToApi(searchTerm, uiPage = 1) {
    if (!searchTerm) return null;

    const startIndex = ((uiPage - 1) * 12) % 10;
    const firstApiPage = Math.floor(((uiPage - 1) * 12) / 10) + 1;
    const secondApiPage = firstApiPage + 1;

    try {
      const [response1, response2] = await Promise.all([
        fetch(this.validationUrl(searchTerm, firstApiPage)),
        fetch(this.validationUrl(searchTerm, secondApiPage))
      ]);

      const json1 = await response1.json();
      const json2 = await response2.json();

      if (json1.Response === "False") {
        return json1;
      }

      const list1 = json1.Search || [];
      const list2 = json2.Search || [];

      const combinedSearch = [...list1, ...list2].slice(startIndex, startIndex + 12);

      return {
        ...json1,
        Search: combinedSearch
      };
    } catch (error) {
      console.error("Помилка при запиті до API:", error);
      return { Response: "False", Error: error.message };
    }
  }
}

export { Finder };