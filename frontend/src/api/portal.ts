import { client, fixturesOn } from './client'
import { analogs, brands, clients, finance, invoices, news, orders, parts, returns, threads, uploads, type Analog, type Part } from '../fixtures'

export type SearchQuery = { q?: string; mode?: string; brand?: string; group?: string }

async function getOrFixture<T>(path: string, params: object | undefined, fallback: T): Promise<T> {
  if (fixturesOn) return fallback
  const { data } = await client.get<T>(path, { params })
  return data
}

export function searchParts(query: SearchQuery) {
  const q = (query.q || '').replace(/[\s-]/g, '').toLowerCase()
  const found = parts.filter((part) => {
    const article = part.article.replace(/-/g, '').toLowerCase()
    const byText = !q || article.includes(q) || part.name.toLowerCase().includes(q)
    const byBrand = !query.brand || part.brand === query.brand
    const byGroup = !query.group || part.group === query.group
    return byText && byBrand && byGroup
  })
  return getOrFixture('/search', query, found)
}

export function getPart(article: string) {
  const part = parts.find((item) => item.article === article) ?? null
  const list = analogs[article] ?? []
  return getOrFixture<{ part: Part | null; analogs: Analog[] }>(`/parts/${encodeURIComponent(article)}`, undefined, { part, analogs: list })
}

export const getBrands = () => getOrFixture('/brands', undefined, brands)
export const getNews = () => getOrFixture('/news', undefined, news)
export const getOrders = () => getOrFixture('/orders', undefined, orders)
export const getReturns = () => getOrFixture('/returns', undefined, returns)
export const getThreads = () => getOrFixture('/messages', undefined, threads)
export const getFinance = () => getOrFixture('/finance', undefined, { ...finance, invoices })
export const getClients = () => getOrFixture('/admin/clients', undefined, clients)
export const getUploads = () => getOrFixture('/admin/uploads', undefined, uploads)

export async function sendForm(path: string, body: unknown) {
  if (fixturesOn) return { ok: true }
  const { data } = await client.post(path, body)
  return data
}
