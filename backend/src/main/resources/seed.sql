-- AI Query Engine - Seed Data
-- 50 customers, 200+ orders

TRUNCATE TABLE orders, customers RESTART IDENTITY CASCADE;

INSERT INTO customers (name, email, city, created_at) VALUES
('Alice Johnson',      'alice.johnson@example.com',    'New York',     '2023-01-15 09:00:00'),
('Bob Smith',          'bob.smith@example.com',        'Los Angeles',  '2023-01-20 10:30:00'),
('Carol White',        'carol.white@example.com',      'Chicago',      '2023-02-01 08:45:00'),
('David Brown',        'david.brown@example.com',      'Houston',      '2023-02-10 11:00:00'),
('Eva Martinez',       'eva.martinez@example.com',     'Phoenix',      '2023-02-15 14:00:00'),
('Frank Lee',          'frank.lee@example.com',        'Philadelphia', '2023-03-01 09:30:00'),
('Grace Kim',          'grace.kim@example.com',        'San Antonio',  '2023-03-05 10:00:00'),
('Henry Wilson',       'henry.wilson@example.com',     'San Diego',    '2023-03-10 13:00:00'),
('Irene Taylor',       'irene.taylor@example.com',     'Dallas',       '2023-03-15 15:00:00'),
('Jack Anderson',      'jack.anderson@example.com',    'San Jose',     '2023-03-20 16:00:00'),
('Karen Thomas',       'karen.thomas@example.com',     'Austin',       '2023-04-01 09:00:00'),
('Leo Jackson',        'leo.jackson@example.com',      'Jacksonville', '2023-04-05 10:00:00'),
('Mia Harris',         'mia.harris@example.com',       'Fort Worth',   '2023-04-10 11:00:00'),
('Nathan Martin',      'nathan.martin@example.com',    'Columbus',     '2023-04-15 12:00:00'),
('Olivia Garcia',      'olivia.garcia@example.com',    'Charlotte',    '2023-04-20 13:00:00'),
('Paul Robinson',      'paul.robinson@example.com',    'Indianapolis', '2023-05-01 09:00:00'),
('Quinn Clark',        'quinn.clark@example.com',      'San Francisco','2023-05-05 10:00:00'),
('Rachel Rodriguez',   'rachel.rodriguez@example.com', 'Seattle',      '2023-05-10 11:00:00'),
('Sam Lewis',          'sam.lewis@example.com',        'Denver',       '2023-05-15 12:00:00'),
('Tina Lee',           'tina.lee@example.com',         'Nashville',    '2023-05-20 13:00:00'),
('Uma Walker',         'uma.walker@example.com',       'Oklahoma City','2023-06-01 09:00:00'),
('Victor Hall',        'victor.hall@example.com',      'El Paso',      '2023-06-05 10:00:00'),
('Wendy Allen',        'wendy.allen@example.com',      'Washington',   '2023-06-10 11:00:00'),
('Xander Young',       'xander.young@example.com',     'Boston',       '2023-06-15 12:00:00'),
('Yasmine Hernandez',  'yasmine.hernandez@example.com','Las Vegas',    '2023-06-20 13:00:00'),
('Zach King',          'zach.king@example.com',        'Memphis',      '2023-07-01 09:00:00'),
('Amy Wright',         'amy.wright@example.com',       'Louisville',   '2023-07-05 10:00:00'),
('Brian Scott',        'brian.scott@example.com',      'Baltimore',    '2023-07-10 11:00:00'),
('Cindy Green',        'cindy.green@example.com',      'Milwaukee',    '2023-07-15 12:00:00'),
('Derek Adams',        'derek.adams@example.com',      'Albuquerque',  '2023-07-20 13:00:00'),
('Eleanor Baker',      'eleanor.baker@example.com',    'Tucson',       '2023-08-01 09:00:00'),
('Felix Carter',       'felix.carter@example.com',     'Fresno',       '2023-08-05 10:00:00'),
('Gina Mitchell',      'gina.mitchell@example.com',    'Sacramento',   '2023-08-10 11:00:00'),
('Hank Perez',         'hank.perez@example.com',       'Mesa',         '2023-08-15 12:00:00'),
('Isla Roberts',       'isla.roberts@example.com',     'Kansas City',  '2023-08-20 13:00:00'),
('James Turner',       'james.turner@example.com',     'Atlanta',      '2023-09-01 09:00:00'),
('Kara Phillips',      'kara.phillips@example.com',    'Omaha',        '2023-09-05 10:00:00'),
('Liam Campbell',      'liam.campbell@example.com',    'Colorado Springs','2023-09-10 11:00:00'),
('Maya Parker',        'maya.parker@example.com',      'Raleigh',      '2023-09-15 12:00:00'),
('Noah Evans',         'noah.evans@example.com',       'Miami',        '2023-09-20 13:00:00'),
('Penny Edwards',      'penny.edwards@example.com',    'Long Beach',   '2023-10-01 09:00:00'),
('Reid Collins',       'reid.collins@example.com',     'Virginia Beach','2023-10-05 10:00:00'),
('Sara Stewart',       'sara.stewart@example.com',     'Minneapolis',  '2023-10-10 11:00:00'),
('Tom Sanchez',        'tom.sanchez@example.com',      'Tampa',        '2023-10-15 12:00:00'),
('Ursula Morris',      'ursula.morris@example.com',    'New Orleans',  '2023-10-20 13:00:00'),
('Vince Rogers',       'vince.rogers@example.com',     'Arlington',    '2023-11-01 09:00:00'),
('Wilma Reed',         'wilma.reed@example.com',       'Bakersfield',  '2023-11-05 10:00:00'),
('Xavier Cook',        'xavier.cook@example.com',      'Aurora',       '2023-11-10 11:00:00'),
('Yolanda Morgan',     'yolanda.morgan@example.com',   'Honolulu',     '2023-11-15 12:00:00'),
('Zoe Bell',           'zoe.bell@example.com',         'Anaheim',      '2023-11-20 13:00:00');

INSERT INTO orders (customer_id, amount, status, order_date) VALUES
-- Alice Johnson (1) - high spender
(1, 1250.00, 'completed', '2023-02-01 10:00:00'),
(1, 890.50,  'completed', '2023-04-10 11:00:00'),
(1, 320.75,  'completed', '2023-06-15 12:00:00'),
(1, 2100.00, 'completed', '2023-08-20 13:00:00'),
(1, 450.00,  'pending',   '2024-01-05 09:00:00'),

-- Bob Smith (2)
(2, 540.00,  'completed', '2023-03-01 10:00:00'),
(2, 1100.00, 'completed', '2023-05-15 11:00:00'),
(2, 75.50,   'cancelled', '2023-07-20 12:00:00'),
(2, 980.00,  'completed', '2023-10-01 13:00:00'),

-- Carol White (3)
(3, 300.00,  'completed', '2023-03-10 10:00:00'),
(3, 450.25,  'completed', '2023-06-20 11:00:00'),
(3, 1800.00, 'completed', '2023-09-05 12:00:00'),

-- David Brown (4)
(4, 200.00,  'completed', '2023-04-01 10:00:00'),
(4, 650.00,  'refunded',  '2023-06-10 11:00:00'),
(4, 420.00,  'completed', '2023-09-15 12:00:00'),
(4, 1350.00, 'completed', '2023-12-01 13:00:00'),

-- Eva Martinez (5)
(5, 870.00,  'completed', '2023-03-20 10:00:00'),
(5, 530.00,  'completed', '2023-07-01 11:00:00'),
(5, 1200.00, 'completed', '2023-10-10 12:00:00'),
(5, 90.00,   'cancelled', '2023-12-15 13:00:00'),

-- Frank Lee (6)
(6, 760.00,  'completed', '2023-04-05 10:00:00'),
(6, 2200.00, 'completed', '2023-07-20 11:00:00'),
(6, 350.00,  'completed', '2023-11-01 12:00:00'),

-- Grace Kim (7)
(7, 430.00,  'completed', '2023-04-15 10:00:00'),
(7, 910.00,  'completed', '2023-08-05 11:00:00'),
(7, 1650.00, 'completed', '2023-11-10 12:00:00'),
(7, 280.00,  'pending',   '2024-01-10 09:00:00'),

-- Henry Wilson (8)
(8, 500.00,  'completed', '2023-05-01 10:00:00'),
(8, 720.00,  'completed', '2023-08-15 11:00:00'),
(8, 1100.00, 'refunded',  '2023-11-20 12:00:00'),

-- Irene Taylor (9)
(9, 340.00,  'completed', '2023-05-10 10:00:00'),
(9, 1450.00, 'completed', '2023-08-25 11:00:00'),
(9, 620.00,  'completed', '2023-12-05 12:00:00'),

-- Jack Anderson (10)
(10, 890.00, 'completed', '2023-05-20 10:00:00'),
(10, 1750.00,'completed', '2023-09-01 11:00:00'),
(10, 430.00, 'cancelled', '2023-12-10 12:00:00'),

-- Karen Thomas (11)
(11, 610.00, 'completed', '2023-06-01 10:00:00'),
(11, 980.00, 'completed', '2023-09-10 11:00:00'),
(11, 1300.00,'completed', '2023-12-20 12:00:00'),

-- Leo Jackson (12)
(12, 250.00, 'completed', '2023-06-05 10:00:00'),
(12, 780.00, 'completed', '2023-09-15 11:00:00'),
(12, 1100.00,'completed', '2024-01-01 12:00:00'),

-- Mia Harris (13)
(13, 950.00, 'completed', '2023-06-10 10:00:00'),
(13, 1550.00,'completed', '2023-10-01 11:00:00'),
(13, 370.00, 'refunded',  '2024-01-15 12:00:00'),

-- Nathan Martin (14)
(14, 480.00, 'completed', '2023-06-15 10:00:00'),
(14, 1200.00,'completed', '2023-10-05 11:00:00'),
(14, 650.00, 'completed', '2024-01-20 12:00:00'),

-- Olivia Garcia (15)
(15, 820.00, 'completed', '2023-07-01 10:00:00'),
(15, 2400.00,'completed', '2023-10-10 11:00:00'),
(15, 510.00, 'pending',   '2024-01-25 09:00:00'),

-- Paul Robinson (16)
(16, 390.00, 'completed', '2023-07-05 10:00:00'),
(16, 870.00, 'completed', '2023-10-15 11:00:00'),
(16, 1400.00,'completed', '2024-02-01 12:00:00'),

-- Quinn Clark (17)
(17, 1050.00,'completed', '2023-07-10 10:00:00'),
(17, 780.00, 'completed', '2023-10-20 11:00:00'),
(17, 2100.00,'completed', '2024-02-05 12:00:00'),

-- Rachel Rodriguez (18)
(18, 560.00, 'completed', '2023-07-15 10:00:00'),
(18, 1300.00,'completed', '2023-11-01 11:00:00'),
(18, 430.00, 'cancelled', '2024-02-10 12:00:00'),

-- Sam Lewis (19)
(19, 720.00, 'completed', '2023-07-20 10:00:00'),
(19, 990.00, 'completed', '2023-11-05 11:00:00'),
(19, 1650.00,'completed', '2024-02-15 12:00:00'),

-- Tina Lee (20)
(20, 340.00, 'completed', '2023-08-01 10:00:00'),
(20, 870.00, 'completed', '2023-11-10 11:00:00'),
(20, 1100.00,'completed', '2024-02-20 12:00:00'),

-- Uma Walker (21)
(21, 420.00, 'completed', '2023-08-05 10:00:00'),
(21, 1200.00,'refunded',  '2023-11-15 11:00:00'),
(21, 580.00, 'completed', '2024-02-25 12:00:00'),

-- Victor Hall (22)
(22, 960.00, 'completed', '2023-08-10 10:00:00'),
(22, 1450.00,'completed', '2023-11-20 11:00:00'),
(22, 320.00, 'pending',   '2024-03-01 09:00:00'),

-- Wendy Allen (23)
(23, 750.00, 'completed', '2023-08-15 10:00:00'),
(23, 1900.00,'completed', '2023-12-01 11:00:00'),
(23, 680.00, 'completed', '2024-03-05 12:00:00'),

-- Xander Young (24)
(24, 500.00, 'completed', '2023-08-20 10:00:00'),
(24, 830.00, 'completed', '2023-12-05 11:00:00'),
(24, 1250.00,'completed', '2024-03-10 12:00:00'),

-- Yasmine Hernandez (25)
(25, 670.00, 'completed', '2023-09-01 10:00:00'),
(25, 1100.00,'completed', '2023-12-10 11:00:00'),
(25, 2300.00,'completed', '2024-03-15 12:00:00'),

-- Zach King (26)
(26, 290.00, 'completed', '2023-09-05 10:00:00'),
(26, 740.00, 'cancelled', '2023-12-15 11:00:00'),
(26, 1050.00,'completed', '2024-03-20 12:00:00'),

-- Amy Wright (27)
(27, 610.00, 'completed', '2023-09-10 10:00:00'),
(27, 1350.00,'completed', '2024-01-01 11:00:00'),
(27, 470.00, 'completed', '2024-03-25 12:00:00'),

-- Brian Scott (28)
(28, 880.00, 'completed', '2023-09-15 10:00:00'),
(28, 1700.00,'completed', '2024-01-05 11:00:00'),
(28, 530.00, 'refunded',  '2024-04-01 12:00:00'),

-- Cindy Green (29)
(29, 430.00, 'completed', '2023-09-20 10:00:00'),
(29, 960.00, 'completed', '2024-01-10 11:00:00'),
(29, 1400.00,'completed', '2024-04-05 12:00:00'),

-- Derek Adams (30)
(30, 760.00, 'completed', '2023-10-01 10:00:00'),
(30, 1150.00,'completed', '2024-01-15 11:00:00'),
(30, 890.00, 'pending',   '2024-04-10 09:00:00'),

-- Eleanor Baker (31)
(31, 540.00, 'completed', '2023-10-05 10:00:00'),
(31, 1650.00,'completed', '2024-01-20 11:00:00'),
(31, 720.00, 'completed', '2024-04-15 12:00:00'),

-- Felix Carter (32)
(32, 320.00, 'completed', '2023-10-10 10:00:00'),
(32, 870.00, 'completed', '2024-01-25 11:00:00'),
(32, 1300.00,'completed', '2024-04-20 12:00:00'),

-- Gina Mitchell (33)
(33, 980.00, 'completed', '2023-10-15 10:00:00'),
(33, 1450.00,'completed', '2024-02-01 11:00:00'),
(33, 610.00, 'cancelled', '2024-04-25 12:00:00'),

-- Hank Perez (34)
(34, 450.00, 'completed', '2023-10-20 10:00:00'),
(34, 1100.00,'completed', '2024-02-05 11:00:00'),
(34, 1750.00,'completed', '2024-05-01 12:00:00'),

-- Isla Roberts (35)
(35, 690.00, 'completed', '2023-11-01 10:00:00'),
(35, 930.00, 'refunded',  '2024-02-10 11:00:00'),
(35, 1200.00,'completed', '2024-05-05 12:00:00'),

-- James Turner (36)
(36, 820.00, 'completed', '2023-11-05 10:00:00'),
(36, 1550.00,'completed', '2024-02-15 11:00:00'),
(36, 780.00, 'completed', '2024-05-10 12:00:00'),

-- Kara Phillips (37)
(37, 370.00, 'completed', '2023-11-10 10:00:00'),
(37, 990.00, 'completed', '2024-02-20 11:00:00'),
(37, 1600.00,'completed', '2024-05-15 12:00:00'),

-- Liam Campbell (38)
(38, 510.00, 'completed', '2023-11-15 10:00:00'),
(38, 1250.00,'completed', '2024-02-25 11:00:00'),
(38, 870.00, 'pending',   '2024-05-20 09:00:00'),

-- Maya Parker (39)
(39, 730.00, 'completed', '2023-11-20 10:00:00'),
(39, 1800.00,'completed', '2024-03-01 11:00:00'),
(39, 490.00, 'completed', '2024-05-25 12:00:00'),

-- Noah Evans (40)
(40, 860.00, 'completed', '2023-12-01 10:00:00'),
(40, 1350.00,'completed', '2024-03-05 11:00:00'),
(40, 2050.00,'completed', '2024-06-01 12:00:00'),

-- Penny Edwards (41)
(41, 420.00, 'completed', '2023-12-05 10:00:00'),
(41, 780.00, 'cancelled', '2024-03-10 11:00:00'),
(41, 1150.00,'completed', '2024-06-05 12:00:00'),

-- Reid Collins (42)
(42, 950.00, 'completed', '2023-12-10 10:00:00'),
(42, 1700.00,'completed', '2024-03-15 11:00:00'),
(42, 630.00, 'completed', '2024-06-10 12:00:00'),

-- Sara Stewart (43)
(43, 560.00, 'completed', '2023-12-15 10:00:00'),
(43, 1050.00,'refunded',  '2024-03-20 11:00:00'),
(43, 1400.00,'completed', '2024-06-15 12:00:00'),

-- Tom Sanchez (44)
(44, 790.00, 'completed', '2023-12-20 10:00:00'),
(44, 1600.00,'completed', '2024-03-25 11:00:00'),
(44, 840.00, 'completed', '2024-06-20 12:00:00'),

-- Ursula Morris (45)
(45, 640.00, 'completed', '2023-12-25 10:00:00'),
(45, 1150.00,'completed', '2024-04-01 11:00:00'),
(45, 1900.00,'completed', '2024-06-25 12:00:00'),

-- Vince Rogers (46)
(46, 480.00, 'completed', '2024-01-01 10:00:00'),
(46, 930.00, 'completed', '2024-04-05 11:00:00'),
(46, 1250.00,'pending',   '2024-07-01 09:00:00'),

-- Wilma Reed (47)
(47, 720.00, 'completed', '2024-01-05 10:00:00'),
(47, 1400.00,'completed', '2024-04-10 11:00:00'),
(47, 670.00, 'completed', '2024-07-05 12:00:00'),

-- Xavier Cook (48)
(48, 850.00, 'completed', '2024-01-10 10:00:00'),
(48, 1650.00,'completed', '2024-04-15 11:00:00'),
(48, 930.00, 'refunded',  '2024-07-10 12:00:00'),

-- Yolanda Morgan (49)
(49, 390.00, 'completed', '2024-01-15 10:00:00'),
(49, 870.00, 'cancelled', '2024-04-20 11:00:00'),
(49, 1350.00,'completed', '2024-07-15 12:00:00'),

-- Zoe Bell (50)
(50, 610.00, 'completed', '2024-01-20 10:00:00'),
(50, 1200.00,'completed', '2024-04-25 11:00:00'),
(50, 1800.00,'completed', '2024-07-20 12:00:00'),

-- Extra high-value orders for top customers
(1,  3500.00,'completed', '2024-03-01 10:00:00'),
(6,  2800.00,'completed', '2024-04-01 10:00:00'),
(15, 3100.00,'completed', '2024-05-01 10:00:00'),
(17, 2600.00,'completed', '2024-06-01 10:00:00'),
(25, 2900.00,'completed', '2024-07-01 10:00:00'),
(40, 2700.00,'completed', '2024-07-15 10:00:00'),
(45, 3200.00,'completed', '2024-07-25 10:00:00');
