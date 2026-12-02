import { useEffect, useState } from 'react'
import { getOrders } from '../api/portal'
import { orderLines, orders as sample, rub } from '../fixtures'
import { useAuth } from '../context/AuthContext'

export function OrdersPage() {
  const { user } = useAuth()
  const [list, setList] = useState(sample)
  useEffect(() => { getOrders().then(setList) }, [])
  if (!user) return <Gate title="Заказы" />
  return (
    <>
      <h1>Заказы</h1>
      <p className="lead">Все заказы вашей компании. Нажмите номер, чтобы увидеть состав.</p>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Заказ</th><th>Дата</th><th>Состав</th><th>Сумма</th><th>Статус</th></tr></thead>
          <tbody>
            {list.map((order) => (
              <tr key={order.number}>
                <td><b>{order.number}</b></td>
                <td>{order.date}</td>
                <td>{order.summary}</td>
                <td>{rub(order.sum)}</td>
                <td><span className={`pill ${order.kind}`}>{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Заказ 10482</h2>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Деталь</th><th>Номер</th><th>Шт</th><th>Сумма</th></tr></thead>
          <tbody>
            {orderLines.map((line) => (
              <tr key={line.article}><td>{line.name}</td><td>{line.article}</td><td>{line.qty}</td><td>{rub(line.sum)}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="muted">{list[0]?.note}</p>
      </div>
    </>
  )
}

export function Gate({ title }: { title: string }) {
  return (
    <>
      <h1>{title}</h1>
      <p className="notice">Этот раздел открывается после входа. Регистрацию подтверждает сотрудник.</p>
    </>
  )
}
