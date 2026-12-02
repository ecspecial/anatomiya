import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { AdminLayout, PortalLayout } from './components/Layout'
import { MainPage } from './pages/MainPage'
import { SearchPage } from './pages/SearchPage'
import { PartPage } from './pages/PartPage'
import { NewsPage } from './pages/NewsPage'
import { OrdersPage } from './pages/OrdersPage'
import { ReturnsPage } from './pages/ReturnsPage'
import { MessagesPage } from './pages/MessagesPage'
import { ContactsPage } from './pages/ContactsPage'
import { FinancePage } from './pages/FinancePage'
import { LoginPage, NotFoundPage, RegisterPage, StaffLoginPage } from './pages/AuthPages'
import { STAFF_PATH } from './staffPath'
import { AdminClientsPage, AdminHomePage, AdminNewsPage, AdminRefsPage, AdminUploadPage } from './pages/AdminPages'

function StaffArea() {
  const { user } = useAuth()
  if (!user || user.role !== 'staff') return <StaffLoginPage />
  return <AdminLayout />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Routes>
          <Route element={<PortalLayout />}>
            <Route index element={<MainPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="part/:article" element={<PartPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="returns" element={<ReturnsPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="finance" element={<FinancePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
          <Route path={STAFF_PATH.slice(1)} element={<StaffArea />}>
            <Route index element={<AdminHomePage />} />
            <Route path="upload" element={<AdminUploadPage />} />
            <Route path="refs" element={<AdminRefsPage />} />
            <Route path="clients" element={<AdminClientsPage />} />
            <Route path="news" element={<AdminNewsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
