export type Part = {
  article: string
  brand: string
  name: string
  price: number
  qty: number
  note: string
  fitment: string
  group: string
}

export type Analog = { article: string; note: string; price: number; stock: string }

export const brands = ['Toyota', 'Hyundai', 'Kia', 'Volkswagen', 'BMW', 'Mercedes', 'Skoda', 'Renault', 'Nissan', 'Mazda', 'Ford', 'Audi']

export const groups = ['Бамперы', 'Капоты', 'Крылья', 'Фары и фонари']

export const parts: Part[] = [
  { article: '52119-0E010', brand: 'Toyota', name: 'Бампер передний Camry', price: 12400, qty: 4, note: 'В наличии', fitment: 'Camry XV70, 2017–2021, без омывателей фар', group: 'Бамперы' },
  { article: '52119-0E020', brand: 'Toyota', name: 'Бампер передний, с отверстиями', price: 13150, qty: 1, note: 'В наличии', fitment: 'Camry XV70', group: 'Бамперы' },
  { article: '52021-06140', brand: 'Toyota', name: 'Усилитель бампера', price: 4800, qty: 0, note: 'Под заказ · 5 дней', fitment: 'Camry XV70', group: 'Бамперы' },
]

export const analogs: Record<string, Analog[]> = {
  '52119-0E010': [
    { article: 'TY-55110', note: 'Тайвань, бампер передний', price: 9900, stock: 'В наличии' },
    { article: 'SAT ST-TYL5-000-0', note: 'Аналог', price: 8750, stock: 'В наличии' },
    { article: '52119-06916', note: 'Соседний оригинальный номер', price: 0, stock: 'Уточнить' },
  ],
}

export const news = [
  { date: '7 ноября 2026', title: 'Поступили бамперы Toyota Camry и RAV4', text: 'Оригинал и аналоги уже на складе в Екатеринбурге. Номера можно искать как обычно.' },
  { date: '4 ноября 2026', title: 'Обновлён прайс по Hyundai и Kia', text: 'Цены в кабинете уже новые. Старые счета не пересчитываются.' },
  { date: '1 ноября 2026', title: 'График склада в праздники', text: '3 и 4 ноября склад закрыт. Заказы, оформленные 2 ноября, соберём 5 ноября.' },
]

export const orders = [
  { number: '10482', date: '07.11.2026', summary: 'Бампер Camry, 2 позиции', sum: 42300, status: 'В сборке', kind: 'wait' as const, note: 'Склад: будет готов сегодня после 16:00. Самовывоз, Екатеринбург.' },
  { number: '10461', date: '02.11.2026', summary: 'Крыло Kia Rio', sum: 6900, status: 'Отгружен', kind: 'ok' as const, note: '' },
  { number: '10440', date: '28.10.2026', summary: 'Фара Hyundai Solaris', sum: 8200, status: 'Закрыт', kind: 'ok' as const, note: '' },
]

export const orderLines = [
  { name: 'Бампер передний Camry', article: '52119-0E010', qty: 1, sum: 12400 },
  { name: 'Кронштейн бампера', article: '52115-06120', qty: 2, sum: 1800 },
]

export const returns = [
  { id: '14', order: '10461', part: 'Крыло Kia Rio', status: 'Ждём деталь на складе', kind: 'wait' as const },
  { id: '9', order: '10302', part: 'Фара', status: 'Деньги возвращены', kind: 'ok' as const },
]

export const threads = [
  { id: 'warehouse', title: 'Склад', topic: 'Заказ 10482 · сегодня', messages: [
    { author: 'Склад', text: 'Заказ будет готов сегодня после 16:00.' },
    { author: 'Вы', text: 'Заберём завтра утром. Оставьте, пожалуйста, на выдаче.' },
  ] },
  { id: 'anna', title: 'Менеджер Анна', topic: 'Счёт 551 · 1 ноября', messages: [
    { author: 'Анна', text: 'Счёт 551 отправлен на почту.' },
  ] },
]

export const invoices = [
  { number: '552', date: '07.11.2026', order: '10482', sum: 42300, status: 'Ждёт оплаты', kind: 'wait' as const },
  { number: '551', date: '01.11.2026', order: '10461', sum: 6900, status: 'Оплачен', kind: 'ok' as const },
  { number: '540', date: '20.10.2026', order: '10440', sum: 8200, status: 'Оплачен', kind: 'ok' as const },
]

export const finance = { available: 186400, until: '15 ноября', unpaid: 1 }

export const clients = [
  { id: 1, name: 'ООО «Сервис-Север»', inn: '6670000000', city: 'Екатеринбург', status: 'Ждёт', kind: 'wait' as const },
  { id: 2, name: 'ООО «Авто-Юг»', inn: '6160000000', city: 'Ростов-на-Дону', status: 'Доступ открыт', kind: 'ok' as const },
  { id: 3, name: 'ИП Петров', inn: '667100000000', city: 'Екатеринбург', status: 'Доступ открыт', kind: 'ok' as const },
]

export const uploads = [
  { date: '07.11.2026', file: 'price.xlsx', rows: '820', status: 'Готово' },
  { date: '04.11.2026', file: 'crosses.csv', rows: '400 000', status: 'Готово' },
  { date: '01.11.2026', file: 'stock.xlsx', rows: '12 400', status: 'Готово' },
]

export const refBrands = ['Toyota', 'Hyundai', 'Kia', 'Volkswagen']
export const refStatuses = ['Новый', 'В сборке', 'Отгружен', 'Закрыт']
export const refReasons = ['Не подошла', 'Брак', 'Пересорт']

export function rub(value: number) {
  if (!value) return '—'
  return new Intl.NumberFormat('ru-RU').format(value) + ' ₽'
}
