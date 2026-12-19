const endpoints = {
  trending: "/trending/all/week?language=en-US",
  netflixOriginals: "/discover/tv?with_networks=213",
  topRated: "/movie/top_rated?language=en-US",
  action: "/discover/movie?with_genres=28",
  comedy: "/discover/movie?with_genres=35",
  horror: "/discover/movie?with_genres=27",
  romance: "/discover/movie?with_genres=10749",
  documentaries: "/discover/movie?with_genres=99",
};

export async function requestTmdb(endpoint, apiKey) {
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

  const separator = tmdbPath.includes("?") ? "&" : "?";
  const tmdbUrl = `https://api.themoviedb.org/3${tmdbPath}${separator}api_key=${encodeURIComponent(apiKey)}`;
  const tmdbResponse = await fetch(tmdbUrl);
  const data = await tmdbResponse.json();

  return { status: tmdbResponse.status, data };
}
