import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPart } from '../api/portal'
import { Price } from '../components/Price'
import { rub, type Analog, type Part } from '../fixtures'
import { useAuth } from '../context/AuthContext'

export function PartPage() {
  const { article = '' } = useParams()
  const { user } = useAuth()
  const [part, setPart] = useState<Part | null>(null)
  const [list, setList] = useState<Analog[]>([])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let live = true
    setReady(false)
    getPart(article).then((data) => {
      if (!live) return
      setPart(data.part)
      setList(data.analogs)
      setReady(true)
    })
    return () => { live = false }
  }, [article])

  if (!ready) return <p className="muted">Загрузка…</p>
  if (!part) return <p>Такого номера нет в пробной выборке. <Link to="/search">К поиску</Link></p>

  return (
    <>
      <p className="crumbs">Поиск / {part.article}</p>
      <div className="product">
        <div className="photo">фото детали</div>
        <div>
          <h1>{part.name}</h1>
          <p className="lead">{part.brand} · номер {part.article}</p>
          <p><Price value={part.price} /></p>
          <p className={part.qty ? 'ok' : 'wait'}>{part.note}{part.qty ? ` · ${part.qty} шт` : ''} · отгрузка 1–2 дня</p>
          <form className="search-row" style={{ maxWidth: 360, marginTop: 12 }} onSubmit={(e) => { e.preventDefault(); setAdded(true) }}>
            <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} aria-label="Количество" />
            <button className="btn main" type="submit">В заказ</button>
          </form>
          {added ? <p className="hint">{user ? `В пробный заказ: ${qty} шт.` : 'Чтобы положить в заказ, сначала войдите.'}</p> : null}
          <p className="muted">Подходит: {part.fitment}.</p>
        </div>
      </div>
      <h2>Аналоги и кроссы</h2>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Номер</th><th>Что это</th><th>Наличие</th><th>Цена</th></tr></thead>
          <tbody>
            {list.map((item) => (
              <tr key={item.article}>
                <td>{item.article}</td>
                <td>{item.note}</td>
                <td className={item.stock === 'Уточнить' ? 'wait' : 'ok'}>{item.stock}</td>
                <td>{user ? rub(item.price) : 'после входа'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
