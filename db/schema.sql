DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS sport_categories;
DROP TABLE IF EXISTS categories;

CREATE TABLE users (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  text NOT NULL,
  email text NOT NULL UNIQUE,
  role  text NOT NULL DEFAULT 'USER'
        CHECK (role IN ('USER', 'TRAINER', 'ADMIN'))
);

CREATE TABLE events(
    id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title       text          NOT NULL,
    category    text,
    description text,
    time        time          NOT NULL,
    price       numeric(10,2) NOT NULL,
    status      text          NOT NULL DEFAULT 'PUBLISHED'
        CHECK (status IN ('DRAFT', 'PUBLISHED', 'CANCELLED')),
    coach       integer       NOT NULL REFERENCES users(id)
);

CREATE TABLE categories (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name text NOT NULL UNIQUE
);

CREATE TABLE sport_categories (
    sport_id integer NOT NULL REFERENCES events(id),
    category_id integer NOT NULL REFERENCES categories(id),
    PRIMARY KEY (sport_id, category_id)
);

CREATE TABLE orders (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id integer NOT NULL REFERENCES users(id),
    sport_id integer NOT NULL REFERENCES events(id),
    quantity integer NOT NULL CHECK ( quantity > 0 ),
    total_price numeric(10,2) NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

