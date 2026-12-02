import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { searchParts } from '../api/portal'
import { Price } from '../components/Price'
import type { Part } from '../fixtures'

export function SearchPage() {
  const [params] = useSearchParams()
  const [list, setList] = useState<Part[]>([])
  const q = params.get('q') || ''
  const brand = params.get('brand') || ''
  const group = params.get('group') || ''
  const mode = params.get('mode') || 'number'

  useEffect(() => {
    let live = true
    searchParts({ q, brand, group, mode }).then((rows) => { if (live) setList(rows) })
    return () => { live = false }
  }, [q, brand, group, mode])

  return (
    <>
      <p className="crumbs">Главная / Поиск</p>
      <h1>{brand ? brand : group ? group : mode === 'vin' ? 'Поиск по VIN' : 'Поиск по номеру'}</h1>
      <p className="lead">{q ? `Запрос: ${q}` : 'Показаны позиции из пробной выборки.'}</p>
      <div className="panel">
        {list.length === 0 ? <p>Ничего не найдено в пробной выборке.</p> : list.map((part) => (
          <div className="row" key={part.article}>
            <div className="thumb">фото</div>
            <div>
              <div className="name">{part.name}</div>
              <div className="muted">{part.brand} · {part.article}</div>
            </div>
            <div className={part.qty ? 'ok hide-sm' : 'wait hide-sm'}>{part.note}{part.qty ? ` · ${part.qty} шт` : ''}</div>
            <Price value={part.price} />
            <Link className="btn main" to={`/part/${part.article}`}>Открыть</Link>
          </div>
        ))}
      </div>
    </>
  )
}
