import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { STAFF_PATH } from '../staffPath'
import { getClients, getUploads, sendForm } from '../api/portal'
import { useAuth } from '../context/AuthContext'
import { clients as sampleClients, refBrands, refReasons, refStatuses, uploads as sampleUploads } from '../fixtures'

function StaffOnly({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  if (!user || user.role !== 'staff') return <Navigate to={STAFF_PATH} replace />
  return children
}

export function AdminHomePage() {
  return (
    <StaffOnly>
      <h1>Админка</h1>
      <p className="lead">Что сейчас ждёт сотрудника.</p>
      <div className="stats">
        <div className="stat"><div className="muted">Заявки на доступ</div><b>4</b></div>
        <div className="stat"><div className="muted">Заказы в сборке</div><b>2</b></div>
        <div className="stat"><div className="muted">Последняя загрузка</div><b>7 ноября</b></div>
      </div>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Что</th><th>Кто</th><th>Статус</th></tr></thead>
          <tbody>
            <tr><td>Заявка на регистрацию</td><td>ООО «Сервис-Север»</td><td><span className="pill wait">Ждёт проверки</span></td></tr>
            <tr><td>Заказ 10482</td><td>Бампер Camry, 2 позиции</td><td><span className="pill wait">В сборке</span></td></tr>
            <tr><td>Сообщение без ответа</td><td>Склад · заказ 10482</td><td><span className="pill wait">Сегодня</span></td></tr>
          </tbody>
        </table>
      </div>
    </StaffOnly>
  )
}

export function AdminUploadPage() {
  const [list, setList] = useState(sampleUploads)
  const [note, setNote] = useState('')
  useEffect(() => { getUploads().then(setList) }, [])
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const kind = String(new FormData(event.currentTarget).get('kind'))
    sendForm('/admin/uploads', { kind }).then(() => setNote(`${kind}: файл принят в макет`))
  }
  return (
    <StaffOnly>
      <h1>Загрузка файлов</h1>
      <p className="lead">Прайс, кроссы и остатки. После настоящей загрузки поиск увидит новые строки.</p>
      <div className="stats">
        {['Прайс', 'Кроссы', 'Остатки'].map((kind) => (
          <form className="card" key={kind} onSubmit={submit}>
            <h2 style={{ marginTop: 0 }}>{kind}</h2>
            <input name="kind" type="hidden" value={kind} />
            <input name="file" type="file" />
            <button className="btn main" style={{ marginTop: 12 }} type="submit">Загрузить</button>
          </form>
        ))}
      </div>
      {note ? <p className="hint">{note}</p> : null}
      <h2>Уже загружено</h2>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Дата</th><th>Файл</th><th>Строк</th><th>Статус</th></tr></thead>
          <tbody>{list.map((row) => <tr key={row.file}><td>{row.date}</td><td>{row.file}</td><td>{row.rows}</td><td className="ok">{row.status}</td></tr>)}</tbody>
        </table>
      </div>
    </StaffOnly>
  )
}

export function AdminRefsPage() {
  const columns = [
    ['Марки', refBrands],
    ['Статусы заказа', refStatuses],
    ['Причины возврата', refReasons],
  ] as const
  return (
    <StaffOnly>
      <h1>Справочники</h1>
      <p className="lead">Списки, из которых собираются поиск, заказы и возвраты.</p>
      <div className="stats">
        {columns.map(([title, rows]) => (
          <div className="panel" key={title}>
            <h2 style={{ marginTop: 0 }}>{title}</h2>
            <table><tbody>{rows.map((row) => <tr key={row}><td>{row}</td></tr>)}</tbody></table>
            <button className="btn ghost" style={{ marginTop: 10 }} type="button">Добавить</button>
          </div>
        ))}
      </div>
    </StaffOnly>
  )
}

export function AdminClientsPage() {
  const [list, setList] = useState(sampleClients)
  useEffect(() => { getClients().then(setList) }, [])
  return (
    <StaffOnly>
      <h1>Клиенты</h1>
      <p className="lead">Доступ включает сотрудник. Пока заявка не принята, цен нет.</p>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Компания</th><th>ИНН</th><th>Город</th><th>Статус</th><th></th></tr></thead>
          <tbody>
            {list.map((client) => (
              <tr key={client.id}>
                <td>{client.name}</td>
                <td>{client.inn}</td>
                <td>{client.city}</td>
                <td><span className={`pill ${client.kind}`}>{client.status}</span></td>
                <td>{client.kind === 'wait' ? <button className="btn main" type="button" onClick={() => sendForm(`/admin/clients/${client.id}/access`, {})}>Открыть доступ</button> : <button className="btn ghost" type="button">Закрыть</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </StaffOnly>
  )
}

export function AdminNewsPage() {
  const [sent, setSent] = useState(false)
  function submit(event: FormEvent) {
    event.preventDefault()
    sendForm('/admin/news', Object.fromEntries(new FormData(event.currentTarget as HTMLFormElement))).then(() => setSent(true))
  }
  return (
    <StaffOnly>
      <h1>Новости</h1>
      <p className="lead">Текст виден клиентам на главной и в разделе «Новости».</p>
      <form className="panel form" onSubmit={submit}>
        <label>Заголовок</label>
        <input name="title" defaultValue="Поступили бамперы Toyota Camry и RAV4" />
        <label>Текст</label>
        <textarea name="body" defaultValue="Оригинал и аналоги уже на складе в Екатеринбурге." />
        <button className="btn main" style={{ marginTop: 12 }} type="submit">Опубликовать</button>
        {sent ? <p className="hint">Новость принята в макет.</p> : null}
      </form>
    </StaffOnly>
  )
}
