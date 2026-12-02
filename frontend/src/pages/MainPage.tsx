import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { brands, groups, news } from '../fixtures'

export function MainPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<'number' | 'vin'>('number')
  const [q, setQ] = useState('52119-0E010')
  return (
    <>
      <section className="hero-card">
        <div className="kicker">Анатомия-Авто</div>
        <h1>Найдите кузовную деталь за несколько секунд</h1>
        <p className="lead">По номеру, по VIN или по марке автомобиля. Свои позиции и аналоги — на одном экране.</p>
        <div className="tabs">
          <button className={mode === 'number' ? 'tab on' : 'tab'} onClick={() => setMode('number')}>По номеру</button>
          <button className={mode === 'vin' ? 'tab on' : 'tab'} onClick={() => setMode('vin')}>По VIN</button>
        </div>
        <form className="search-row" onSubmit={(e) => { e.preventDefault(); navigate(`/search?mode=${mode}&q=${encodeURIComponent(q)}`) }}>
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label={mode === 'vin' ? 'VIN' : 'Номер'} />
          <button className="btn main" type="submit">Найти</button>
        </form>
        <p className="hint">Можно вставить номер как есть: с дефисами, пробелами или без них.</p>
      </section>
      <section className="section">
        <h2>Быстрый подбор кузовных по маркам</h2>
        <div className="brands">
          {brands.map((brand) => <Link className="brand" key={brand} to={`/search?brand=${encodeURIComponent(brand)}`}>{brand}</Link>)}
        </div>
      </section>
      <section className="section">
        <h2>Частые группы</h2>
        <div className="cats">
          {groups.map((group) => <Link className="cat" key={group} to={`/search?group=${encodeURIComponent(group)}`}><span className="mark">▣</span>{group}</Link>)}
        </div>
      </section>
      <section className="section">
        <h2>Новости</h2>
        <div className="news-grid">
          {news.map((item) => (
            <Link className="card" key={item.title} to="/news">
              <div className="muted">{item.date}</div>
              <h3>{item.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
