/** Контракт запросов. Обработчиков ещё нет: фронт ходит в эти пути, когда появится сервер. */

export const routes = {
  auth: {
    login: "POST /api/auth/login",
    logout: "POST /api/auth/logout",
    me: "GET /api/auth/me",
    register: "POST /api/auth/register",
  },
  catalog: {
    search: "GET /api/search",
    part: "GET /api/parts/:article",
    brands: "GET /api/brands",
  },
  cabinet: {
    orders: "GET /api/orders",
    returns: "GET /api/returns",
    createReturn: "POST /api/returns",
    threads: "GET /api/messages",
    sendMessage: "POST /api/messages/:threadId",
    finance: "GET /api/finance",
    news: "GET /api/news",
    contact: "POST /api/contacts",
  },
  admin: {
    overview: "GET /api/admin/overview",
    upload: "POST /api/admin/uploads",
    uploads: "GET /api/admin/uploads",
    refs: "GET /api/admin/refs",
    clients: "GET /api/admin/clients",
    setAccess: "POST /api/admin/clients/:id/access",
    publishNews: "POST /api/admin/news",
  },
} as const
