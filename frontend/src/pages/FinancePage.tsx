import { useEffect, useState } from 'react'
import { getFinance } from '../api/portal'
import { finance, invoices, rub } from '../fixtures'
import { useAuth } from '../context/AuthContext'
import { Gate } from './OrdersPage'

export function FinancePage() {
  const { user } = useAuth()
  const [data, setData] = useState({ ...finance, invoices })
  useEffect(() => { getFinance().then(setData) }, [])
  if (!user) return <Gate title="Финансы" />
  return (
    <>
      <h1>Финансы</h1>
      <p className="lead">Баланс, отсрочка и счета. Это цифры на сайте, не банк и не бухгалтерия.</p>
      <div className="stats">
        <div className="stat"><div className="muted">Доступно к отгрузке</div><b>{rub(data.available)}</b></div>
        <div className="stat"><div className="muted">Отсрочка до</div><b>{data.until}</b></div>
        <div className="stat"><div className="muted">Неоплаченные счета</div><b>{data.unpaid}</b></div>
      </div>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Счёт</th><th>Дата</th><th>Заказ</th><th>Сумма</th><th>Статус</th></tr></thead>
          <tbody>
            {data.invoices.map((row) => (
              <tr key={row.number}><td>{row.number}</td><td>{row.date}</td><td>{row.order}</td><td>{rub(row.sum)}</td><td><span className={`pill ${row.kind}`}>{row.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
