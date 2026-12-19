import { requestTmdb } from "../server/tmdb.js";
import process from "node:process";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  try {
    const result = await requestTmdb(
      request.query.endpoint,
      process.env.TMDB_API_KEY,
      { query: request.query.query },
    );

    response.setHeader(
      "Cache-Control",
      "s-maxage=3600, stale-while-revalidate=86400",
    );
    return response.status(result.status).json(result.data);
  } catch (error) {
    return response.status(error.status || 500).json({ error: error.message });
  }
}
