import { useEffect, useState } from 'react'
import { getNews } from '../api/portal'
import { news as sample } from '../fixtures'

type Item = (typeof sample)[number]

export function NewsPage() {
  const [list, setList] = useState<Item[]>(sample)
  useEffect(() => { getNews().then(setList) }, [])
  return (
    <>
      <h1>Новости</h1>
      <p className="lead">Короткие сообщения склада и офиса. На главной видна только последняя.</p>
      <div className="panel">
        {list.map((item) => (
          <article className="card" key={item.title} style={{ margin: '10px 0' }}>
            <div className="muted">{item.date}</div>
            <h2 style={{ marginTop: 4 }}>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </>
  )
}
