import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { sendForm } from '../api/portal'
import { useAuth } from '../context/AuthContext'
import { STAFF_PATH } from '../staffPath'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('ivanov@service.ru')

  function submit(event: FormEvent) {
    event.preventDefault()
    login(email)
    navigate('/orders')
  }

  return (
    <form className="panel form" onSubmit={submit}>
      <h1>Вход</h1>
      <p className="lead">Цены и наличие открываются после входа.</p>
      <label>Эл. почта</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <label>Пароль</label>
      <input type="password" defaultValue="password" />
      <button className="btn main" style={{ width: '100%', marginTop: 14 }} type="submit">Войти</button>
      <button className="btn ghost" style={{ width: '100%', marginTop: 8 }} type="button" onClick={() => { login(email, 'staff'); navigate(STAFF_PATH) }}>Войти как сотрудник</button>
      <p className="hint">Сервера пока нет: любой пароль открывает пробный кабинет.</p>
      <p className="muted">Нет доступа? <Link to="/register">Оставьте заявку</Link>.</p>
    </form>
  )
}

export function RegisterPage() {
  const [sent, setSent] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendForm('/auth/register', Object.fromEntries(new FormData(event.currentTarget))).then(() => setSent(true))
  }
  return (
    <>
      <h1>Регистрация</h1>
      <p className="lead">Заявка не открывает цены сразу. Сотрудник проверяет компанию и включает доступ.</p>
      <form className="panel form" style={{ maxWidth: 720 }} onSubmit={submit}>
        <div className="stats" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div><label>Компания</label><input name="company" defaultValue="ООО «Сервис-Север»" /></div>
          <div><label>ИНН</label><input name="inn" defaultValue="6670000000" /></div>
          <div><label>Контактное лицо</label><input name="person" defaultValue="Иван Иванов" /></div>
          <div><label>Телефон</label><input name="phone" defaultValue="+7 900 000-00-00" /></div>
          <div><label>Эл. почта</label><input name="email" defaultValue="ivanov@service.ru" /></div>
          <div><label>Город</label><input name="city" defaultValue="Екатеринбург" /></div>
        </div>
        <label>Комментарий</label>
        <textarea name="comment" defaultValue="Нужен договор на кузовные, самовывоз." />
        <button className="btn main" style={{ marginTop: 14 }} type="submit">Отправить заявку</button>
        {sent ? <p className="hint">Заявка записана в макет и ждёт сотрудника.</p> : null}
      </form>
    </>
  )
}

export function StaffLoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  function submit(event: FormEvent) {
    event.preventDefault()
    login(email || 'sklad@anatomiya-avto.ru', 'staff')
    navigate(STAFF_PATH)
  }

  return (
    <div className="app staff-gate">
      <form className="panel form" onSubmit={submit}>
        <h1>Вход</h1>
        <label>Эл. почта</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        <label>Пароль</label>
        <input type="password" autoComplete="current-password" />
        <button className="btn main" style={{ width: '100%', marginTop: 14 }} type="submit">Войти</button>
      </form>
    </div>
  )
}

export function NotFoundPage() {
  return <p>Такой страницы нет. <Link to="/">На главную</Link></p>
}
