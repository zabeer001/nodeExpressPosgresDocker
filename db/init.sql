CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO products (name, price)
VALUES
  ('Keyboard', 49.99),
  ('Mouse', 24.50),
  ('Monitor', 189.00)
ON CONFLICT DO NOTHING;
