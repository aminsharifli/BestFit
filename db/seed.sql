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
  ('Boxing Class', 'Combat', 'Learn boxing techniques and improve endurance.', '17:00', 20, 'PUBLISHED', 6),
  ('CrossFit', 'Strength', 'Intense functional strength training.', '19:00', 25, 'PUBLISHED', 8),
  ('Zumba Dance', 'Dance', 'Burn calories with energetic dance movements.', '16:00', 12, 'PUBLISHED', 7),
  ('Indoor Cycling', 'Cardio', 'Improve cardiovascular fitness through cycling.', '18:30', 15, 'PUBLISHED', 8),
  ('Powerlifting', 'Strength', 'Build strength with weightlifting exercises.', '20:00', 25, 'PUBLISHED', 6),
  ('Stretching', 'Flexibility', 'Improve mobility and reduce muscle tension.', '10:30', 10, 'PUBLISHED', 7);
