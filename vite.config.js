import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { requestTmdb } from './server/tmdb.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')

  return {
    plugins: [
      react(),
      {
        name: 'local-tmdb-api',
        configureServer(server) {
          server.middlewares.use('/api/tmdb', async (request, response) => {
            const requestUrl = new URL(request.url, 'http://localhost')
            const endpoint = requestUrl.searchParams.get('endpoint')

            try {
              const result = await requestTmdb(endpoint, env.TMDB_API_KEY, {
                query: requestUrl.searchParams.get('query'),
              })
              response.statusCode = result.status
              response.setHeader('Content-Type', 'application/json')
              response.end(JSON.stringify(result.data))
            } catch (error) {
              response.statusCode = error.status || 500
              response.setHeader('Content-Type', 'application/json')
              response.end(JSON.stringify({ error: error.message }))
            }
          })
        },
      },
    ],
  }
})
