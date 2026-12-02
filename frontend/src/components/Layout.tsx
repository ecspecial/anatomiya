import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { STAFF_PATH } from '../staffPath'

const links = [
  ['/orders', 'Заказы'],
  ['/returns', 'Возвраты'],
  ['/news', 'Новости'],
  ['/messages', 'Сообщения'],
  ['/contacts', 'Контакты'],
  ['/finance', 'Финансы'],
] as const

export function PortalLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  function leave() {
    logout()
    navigate('/')
  }
  return (
    <div className="app">
      <div className="topbar">
        <div className="topbar-inner">
          <span>Кузовные запчасти для сервисов и магазинов</span>
          <span>+7 (343) 000-00-00 · пн–пт 9:00–18:00</span>
        </div>
      </div>
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" onClick={close}><img className="logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="Анатомия-Авто" /></NavLink>
          <nav className="nav">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to}>{label}{to === '/messages' ? <span className="badge">2</span> : null}</NavLink>
            ))}
          </nav>
          <div className="header-actions">
            {user ? (
              <>
                <span className="who">{user.company}</span>
                <button className="btn ghost" onClick={leave}>Выйти</button>
              </>
            ) : (
              <>
                <NavLink className="btn ghost ghost-desk" to="/login">Войти</NavLink>
                <NavLink className="btn main" to="/register">Регистрация</NavLink>
              </>
            )}
            <button className="burger" aria-label="Меню" onClick={() => setOpen((v) => !v)}>☰</button>
          </div>
        </div>
        <div className={open ? 'drawer open' : 'drawer'}>
          {links.map(([to, label]) => <NavLink key={to} to={to} onClick={close}>{label}</NavLink>)}
          <NavLink to="/login" onClick={close}>Войти</NavLink>
        </div>
      </header>
      <main className="wrap"><Outlet /></main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
            <p>Для сервисов и магазинов запчастей</p>
          </div>
          <nav className="footer-nav">
            {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
          </nav>
          <div className="footer-contact">Екатеринбург<small>info@anatomiya-avto.ru</small></div>
        </div>
      </footer>
      <nav className="bot">
        <NavLink to="/" end>Поиск</NavLink>
        <NavLink to="/orders">Заказы</NavLink>
        <NavLink to="/messages">Сообщения</NavLink>
      </nav>
    </div>
  )
}

const adminLinks = [
  [STAFF_PATH, 'Обзор'],
  [`${STAFF_PATH}/upload`, 'Загрузка'],
  [`${STAFF_PATH}/refs`, 'Справочники'],
  [`${STAFF_PATH}/clients`, 'Клиенты'],
  [`${STAFF_PATH}/news`, 'Новости'],
] as const

export function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <div className="app">
      <div className="topbar">
        <div className="topbar-inner">
          <span>Админка · клиенты этот раздел не видят</span>
          <span>{user?.company || 'Нужен вход сотрудника'}</span>
        </div>
      </div>
      <header className="header">
        <div className="header-inner">
          <img className="logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="Анатомия-Авто" />
          <nav className="nav admin-nav">
            {adminLinks.map(([to, label]) => <NavLink key={to} to={to} end={to === STAFF_PATH}>{label}</NavLink>)}
          </nav>
          <div className="header-actions">
            <button className="btn ghost" onClick={() => navigate('/')}>На сайт</button>
            <button className="btn ghost" onClick={() => { logout(); navigate('/') }}>Выйти</button>
          </div>
        </div>
      </header>
      <main className="wrap"><Outlet /></main>
    </div>
  )
}
