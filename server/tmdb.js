const endpoints = {
  trending: "/trending/all/week?language=en-US",
  netflixOriginals: "/discover/tv?with_networks=213",
  topRated: "/movie/top_rated?language=en-US",
  action: "/discover/movie?with_genres=28",
  comedy: "/discover/movie?with_genres=35",
  horror: "/discover/movie?with_genres=27",
  romance: "/discover/movie?with_genres=10749",
  documentaries: "/discover/movie?with_genres=99",
  search: "/search/multi?include_adult=false&language=en-US",
};

export async function requestTmdb(endpoint, apiKey, parameters = {}) {
  if (!apiKey) {
    const error = new Error("TMDB_API_KEY is not configured");
    error.status = 500;
    throw error;
  }

  const tmdbPath = endpoints[endpoint];
  if (!tmdbPath) {
    const error = new Error("Unknown TMDB endpoint");
    error.status = 400;
    throw error;
  }

  const tmdbUrl = new URL(`https://api.themoviedb.org/3${tmdbPath}`);
  tmdbUrl.searchParams.set("api_key", apiKey);

  if (endpoint === "search") {
    const query = String(parameters.query || "").trim();
    if (!query) {
      const error = new Error("A search query is required");
      error.status = 400;
      throw error;
    }
    tmdbUrl.searchParams.set("query", query);
  }

  const tmdbResponse = await fetch(tmdbUrl);
  const data = await tmdbResponse.json();

  return { status: tmdbResponse.status, data };
}
