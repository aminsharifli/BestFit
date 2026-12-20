INSERT INTO users (name, email, role)
VALUES
  ('Ali Mammadov', 'ali@gmail.com', 'USER'),
  ('Veli Hasanov', 'veli@gmail.com', 'USER'),
  ('Nigar Aliyeva', 'nigar@gmail.com', 'USER'),
  ('Murad Karimov', 'murad@gmail.com', 'USER'),
  ('Aysel Huseynova', 'aysel@gmail.com', 'USER'),
  ('Rashad Ahmadov', 'rashad@gmail.com', 'TRAINER'),
  ('Leyla Ibrahimova', 'leyla@gmail.com', 'TRAINER'),
  ('Kamran Safarov', 'kamran@gmail.com', 'TRAINER'),
  ('Admin User', 'admin@gmail.com', 'ADMIN');


INSERT INTO events (title, category, description, time, price, status, coach)
VALUES
  ('Full Body Workout', 'Fitness', 'A full-body strength and endurance workout.', '10:00', 15, 'PUBLISHED', 6),
  ('Morning Yoga', 'Yoga', 'Improve flexibility, balance and relaxation.', '09:00', 12, 'PUBLISHED', 7),
  ('HIIT Training', 'Cardio', 'High-intensity interval training for fat burning.', '18:00', 18, 'PUBLISHED', 8),
  ('Pilates', 'Fitness', 'Strengthen your core and improve posture.', '11:00', 15, 'PUBLISHED', 7),
  ('Boxing Class', 'Combat', 'Learn boxing techniques and improve endurance.', '17:00', 20, 'CANCELLED', 6),
  ('CrossFit', 'Strength', 'Intense functional strength training.', '19:00', 25, 'PUBLISHED', 8),
  ('Zumba Dance', 'Dance', 'Burn calories with energetic dance movements.', '16:00', 12, 'PUBLISHED', 7),
  ('Indoor Cycling', 'Cardio', 'Improve cardiovascular fitness through cycling.', '18:30', 15, 'PUBLISHED', 8),
  ('Powerlifting', 'Strength', 'Build strength with weightlifting exercises.', '20:00', 25, 'PUBLISHED', 6),
  ('Stretching', 'Flexibility', 'Improve mobility and reduce muscle tension.', '10:30', 10, 'DRAFT', 7);

INSERT INTO categories (name)
VALUES
  ('Fitness'),
  ('Yoga'),
  ('Cardio'),
  ('Combat'),
  ('Strength'),
  ('Dance'),
  ('Flexibility'),
  ('Swimming');


INSERT INTO sport_categories (sport_id, category_id)
VALUES
  (1, 1),
  (1, 5),
  (2, 2),
  (3, 3),
  (4, 1),
  (4, 7),
  (5, 4),
  (6, 5),
  (6, 3),
  (7, 6),
  (7, 3),
  (8, 3),
  (9, 5),
  (10, 7);

INSERT INTO orders (user_id, event_id, quantity, total_price, created_at)
VALUES
  (1, 1, 2, 30, '2026-12-01T09:00:00.000Z'),
  (2, 1, 1, 15, '2026-12-01T10:30:00.000Z'),
  (3, 2, 2, 24, '2026-12-02T12:00:00.000Z'),
  (4, 3, 1, 18, '2026-12-03T18:20:00.000Z'),
  (5, 3, 2, 36, '2026-12-03T19:05:00.000Z'),
  (3, 4, 1, 15, '2026-12-04T08:15:00.000Z'),
  (1, 6, 2, 50, '2026-12-04T11:40:00.000Z'),
  (5, 7, 1, 12, '2026-12-05T14:00:00.000Z'),
  (2, 8, 3, 45, '2026-12-06T15:30:00.000Z'),
  (4, 9, 2, 50, '2026-12-07T16:00:00.000Z');