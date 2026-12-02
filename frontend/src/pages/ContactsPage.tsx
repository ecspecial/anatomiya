import { useState, type FormEvent } from 'react'
import { sendForm } from '../api/portal'

export function ContactsPage() {
  const [sent, setSent] = useState(false)
  function submit(event: FormEvent) {
    event.preventDefault()
    sendForm('/contacts', Object.fromEntries(new FormData(event.currentTarget as HTMLFormElement))).then(() => setSent(true))
  }
  return (
    <>
      <h1>Контакты</h1>
      <p className="lead">Телефон и адрес на экране — пример, подставим ваши.</p>
      <div className="stats">
        <div className="card"><div className="muted">Телефон</div><b>+7 (343) 000-00-00</b></div>
        <div className="card"><div className="muted">Почта</div><b>info@anatomiya-avto.ru</b></div>
        <div className="card"><div className="muted">Время</div><b>пн–пт 9:00–18:00</b></div>
      </div>
      <div className="split">
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>Склад и офис</h2>
          <p>Екатеринбург, ул. Примерная, 10</p>
          <p className="muted">Самовывоз по готовому заказу.</p>
        </div>
        <form className="panel" onSubmit={submit}>
          <h2 style={{ marginTop: 0 }}>Написать, если ещё нет доступа</h2>
          <label>Имя</label><input name="name" defaultValue="Иван Иванов" />
          <label>Телефон</label><input name="phone" defaultValue="+7 900 000-00-00" />
          <label>Вопрос</label><textarea name="text" defaultValue="Хотим открыть договор на кузовные." />
          <button className="btn main" style={{ marginTop: 10 }} type="submit">Отправить</button>
          {sent ? <p className="hint">Сообщение сохранено в макете.</p> : null}
        </form>
      </div>
    </>
  )
}
