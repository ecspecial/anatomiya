-- Черновик схемы. На сервере ещё не применяется автоматически, кроме локального Postgres из docker-compose.

CREATE TABLE companies (
  id            bigserial PRIMARY KEY,
  name          text NOT NULL,
  inn           text NOT NULL UNIQUE,
  city          text,
  phone         text,
  email         text,
  status        text NOT NULL DEFAULT 'pending',
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE users (
  id            bigserial PRIMARY KEY,
  company_id    bigint REFERENCES companies (id),
  email         text NOT NULL UNIQUE,
  password_hash text,
  role          text NOT NULL DEFAULT 'client',
  name          text,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE parts (
  article       text PRIMARY KEY,
  brand         text NOT NULL,
  name          text NOT NULL,
  price_kop     bigint,
  stock_qty     integer NOT NULL DEFAULT 0,
  stock_note    text,
  fitment       text
);

CREATE INDEX parts_article_norm_idx ON parts (lower(replace(article, '-', '')));
CREATE INDEX parts_brand_idx ON parts (brand);

CREATE TABLE crosses (
  id            bigserial PRIMARY KEY,
  article       text NOT NULL REFERENCES parts (article),
  analog        text NOT NULL,
  note          text,
  price_kop     bigint
);

CREATE INDEX crosses_article_idx ON crosses (article);

CREATE TABLE brands (
  id            serial PRIMARY KEY,
  name          text NOT NULL UNIQUE
);

CREATE TABLE order_statuses (
  code          text PRIMARY KEY,
  title         text NOT NULL
);

CREATE TABLE return_reasons (
  id            serial PRIMARY KEY,
  title         text NOT NULL UNIQUE
);

CREATE TABLE orders (
  id            bigserial PRIMARY KEY,
  company_id    bigint NOT NULL REFERENCES companies (id),
  number        text NOT NULL UNIQUE,
  status        text NOT NULL REFERENCES order_statuses (code),
  placed_on     date NOT NULL,
  note          text
);

CREATE TABLE order_items (
  id            bigserial PRIMARY KEY,
  order_id      bigint NOT NULL REFERENCES orders (id),
  article       text NOT NULL,
  name          text NOT NULL,
  qty           integer NOT NULL,
  sum_kop       bigint NOT NULL
);

CREATE TABLE returns (
  id            bigserial PRIMARY KEY,
  company_id    bigint NOT NULL REFERENCES companies (id),
  order_id      bigint NOT NULL REFERENCES orders (id),
  reason_id     bigint NOT NULL REFERENCES return_reasons (id),
  comment       text,
  status        text NOT NULL DEFAULT 'waiting',
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE threads (
  id            bigserial PRIMARY KEY,
  company_id    bigint NOT NULL REFERENCES companies (id),
  title         text NOT NULL,
  topic         text
);

CREATE TABLE messages (
  id            bigserial PRIMARY KEY,
  thread_id     bigint NOT NULL REFERENCES threads (id),
  author        text NOT NULL,
  body          text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE invoices (
  id            bigserial PRIMARY KEY,
  company_id    bigint NOT NULL REFERENCES companies (id),
  number        text NOT NULL,
  issued_on     date NOT NULL,
  order_number  text,
  sum_kop       bigint NOT NULL,
  status        text NOT NULL
);

CREATE TABLE news (
  id            bigserial PRIMARY KEY,
  published_on  date NOT NULL,
  title         text NOT NULL,
  body          text NOT NULL,
  visible       boolean NOT NULL DEFAULT true
);

CREATE TABLE uploads (
  id            bigserial PRIMARY KEY,
  kind          text NOT NULL,
  filename      text NOT NULL,
  row_count     integer,
  status        text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);
