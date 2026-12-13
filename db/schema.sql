DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS users;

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

