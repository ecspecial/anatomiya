import axios from 'axios'

/** Общий клиент. Токен сюда не кладём: когда появится сервер, сессия будет в httpOnly-cookie. */
export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
})

export const fixturesOn = import.meta.env.VITE_USE_FIXTURES !== 'false'
