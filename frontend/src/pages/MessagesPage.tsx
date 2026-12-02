import { useEffect, useState, type FormEvent } from 'react'
import { getThreads, sendForm } from '../api/portal'
import { threads as sample } from '../fixtures'
import { useAuth } from '../context/AuthContext'
import { Gate } from './OrdersPage'

export function MessagesPage() {
  const { user } = useAuth()
  const [list, setList] = useState(sample)
  const [current, setCurrent] = useState(sample[0].id)
  const [sent, setSent] = useState('')
  useEffect(() => { getThreads().then(setList) }, [])
  if (!user) return <Gate title="Сообщения" />
  const thread = list.find((item) => item.id === current) ?? list[0]

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = String(new FormData(event.currentTarget).get('text') || '')
    sendForm(`/messages/${thread.id}`, { text }).then(() => setSent(text))
    event.currentTarget.reset()
  }

  return (
    <>
      <h1>Сообщения</h1>
      <p className="lead">Переписка со складом и менеджером.</p>
      <div className="split">
        <div className="panel">
          {list.map((item) => (
            <button className={item.id === thread.id ? 'thread on' : 'thread'} key={item.id} onClick={() => setCurrent(item.id)}>
              <b>{item.title}</b>
              <div className="muted">{item.topic}</div>
            </button>
          ))}
        </div>
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>{thread.title} · {thread.topic}</h2>
          {thread.messages.map((message) => (
            <div className={message.author === 'Вы' ? 'msg me' : 'msg'} key={message.text}><b>{message.author}</b><br />{message.text}</div>
          ))}
          {sent ? <div className="msg me"><b>Вы</b><br />{sent}</div> : null}
          <form onSubmit={submit}>
            <label>Ответ</label>
            <textarea name="text" />
            <button className="btn main" style={{ marginTop: 8 }} type="submit">Отправить</button>
          </form>
        </div>
      </div>
    </>
  )
}
