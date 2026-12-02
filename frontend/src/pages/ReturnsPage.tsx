import { useEffect, useState, type FormEvent } from 'react'
import { getReturns, sendForm } from '../api/portal'
import { returns as sample } from '../fixtures'
import { useAuth } from '../context/AuthContext'
import { Gate } from './OrdersPage'

export function ReturnsPage() {
  const { user } = useAuth()
  const [list, setList] = useState(sample)
  const [sent, setSent] = useState(false)
  useEffect(() => { getReturns().then(setList) }, [])
  if (!user) return <Gate title="Возвраты" />

  function submit(event: FormEvent) {
    event.preventDefault()
    const form = new FormData(event.currentTarget as HTMLFormElement)
    sendForm('/returns', Object.fromEntries(form)).then(() => setSent(true))
  }

  return (
    <>
      <h1>Возвраты</h1>
      <p className="lead">Заявка привязана к заказу. Статус видно здесь же.</p>
      <div className="split">
        <form className="panel" onSubmit={submit}>
          <h2 style={{ marginTop: 0 }}>Новая заявка</h2>
          <label>Заказ</label>
          <select name="order" defaultValue="10461"><option>10461 · крыло Kia Rio</option><option>10440 · фара Solaris</option></select>
          <label>Причина</label>
          <select name="reason" defaultValue="Не подошла"><option>Не подошла на автомобиль</option><option>Брак</option><option>Пересорт</option></select>
          <label>Комментарий</label>
          <textarea name="comment" defaultValue="Крыло не совпало с креплением." />
          <button className="btn main" style={{ marginTop: 12 }} type="submit">Отправить заявку</button>
          {sent ? <p className="hint">Заявка принята в макет. На сервер она уйдёт, когда он будет подключён.</p> : null}
        </form>
        <div className="panel table-wrap">
          <h2 style={{ marginTop: 0 }}>Уже открытые</h2>
          <table>
            <thead><tr><th>Заявка</th><th>Заказ</th><th>Деталь</th><th>Статус</th></tr></thead>
            <tbody>
              {list.map((item) => (
                <tr key={item.id}><td>{item.id}</td><td>{item.order}</td><td>{item.part}</td><td><span className={`pill ${item.kind}`}>{item.status}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
