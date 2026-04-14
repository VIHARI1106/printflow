CREATE TABLE IF NOT EXISTS users(
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  password_hash TEXT
);

CREATE TABLE IF NOT EXISTS orders(
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  shop_id INT,
  status TEXT DEFAULT 'created',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS files(
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  filename TEXT,
  storage_path TEXT,
  uploaded_at TIMESTAMP DEFAULT NOW()
);
