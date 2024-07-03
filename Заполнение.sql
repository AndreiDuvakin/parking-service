INSERT INTO public."Marks" ("Name") VALUES
('Toyota'),
('Honda'),
('BMW'),
('Mercedes-Benz'),
('Audi');

INSERT INTO public."Colors" ("Name", "HEX") VALUES
('Красный', '#FF0000'),
('Синий', '#0000FF'),
('Зеленый', '#00FF00'),
('Черный', '#000000'),
('Белый', '#FFFFFF');

INSERT INTO public."Floors" ("Number", "FreeCount") VALUES
('Первый', 10),
('Второй', 8),
('Третий', 12),
('Четвертый', 5),
('Пятый', 7);

INSERT INTO public."Posts" ("Name") VALUES
('Охранник'),
('Кассир'),
('Администратор'),
('Уборщик'),
('Механик');

INSERT INTO public."Models" ("Name", "Year", "IsElectric", "MarkId") VALUES
('Corolla', 2020, false, 1),
('Civic', 2021, false, 2),
('X5', 2019, false, 3),
('E-Class', 2018, false, 4),
('A4', 2020, false, 5),
('Prius', 2021, true, 1),
('Accord', 2020, false, 2),
('X3', 2019, false, 3),
('C-Class', 2018, false, 4),
('A6', 2020, false, 5),
('Camry', 2021, false, 1),
('Fit', 2020, false, 2),
('X6', 2019, false, 3),
('GLE', 2018, false, 4),
('Q7', 2020, false, 5);

INSERT INTO public."Owners" ("FirstName", "LastName", "Patronymic", "Phone", "Email", "Birthday") VALUES
('Иван', 'Иванов', 'Иванович', '+79160000000', 'ivanov@example.com', '1980-01-01'),
('Петр', 'Петров', 'Петрович', '+79160000001', 'petrov@example.com', '1985-02-02'),
('Сергей', 'Сергеев', 'Сергеевич', '+79160000002', 'sergeev@example.com', '1990-03-03'),
('Алексей', 'Алексеев', 'Алексеевич', '+79160000003', 'alekseev@example.com', '1975-04-04'),
('Николай', 'Николаев', 'Николаевич', '+79160000004', 'nikolaev@example.com', '1988-05-05');

INSERT INTO public."Staff" ("FirstName", "LastName", "Patronymic", "Phone", "Email", "Birthday", "Login", "Password", "PostId") VALUES
('Дмитрий', 'Дмитриев', 'Дмитриевич', '+79160000010', 'dmitriev@example.com', '1980-06-06', 'dmitriev', 'password1', 1),
('Владимир', 'Владимиров', 'Владимирович', '+79160000011', 'vladimirov@example.com', '1985-07-07', 'vladimirov', 'password2', 2),
('Александр', 'Александров', 'Александрович', '+79160000012', 'alexandrov@example.com', '1990-08-08', 'alexandrov', 'password3', 3),
('Михаил', 'Михайлов', 'Михайлович', '+79160000013', 'mikhailov@example.com', '1975-09-09', 'mikhailov', 'password4', 4),
('Юрий', 'Юрьев', 'Юрьевич', '+79160000014', 'yuriev@example.com', '1988-10-10', 'yuriev', 'password5', 5);

INSERT INTO public."ParkingPlaces" ("Number", "HasCharging", "IsFree", "FloorId") VALUES
(1, true, true, 1),
(2, false, true, 1),
(3, true, false, 2),
(4, false, true, 2),
(5, true, false, 3),
(6, false, true, 3),
(7, true, false, 4),
(8, false, true, 4),
(9, true, false, 5),
(10, false, true, 5);

INSERT INTO public."Cars" ("Number", "ColorId", "OwnerId", "ModelId") VALUES
('A001AА123', 1, 1, 1),
('B002BВ456', 2, 2, 2),
('C003CС789', 3, 3, 3),
('E004EЕ012', 4, 4, 4),
('H005HН345', 5, 5, 5),
('K006KК678', 1, 1, 6),
('M007MМ901', 2, 2, 7),
('O008OО234', 3, 3, 8),
('P009PР567', 4, 4, 9),
('T010TТ890', 5, 5, 10),
('A011AА123', 1, 1, 11),
('B012BВ456', 2, 2, 12),
('C013CС789', 3, 3, 13),
('E014EЕ012', 4, 4, 14),
('H015HН345', 5, 5, 15),
('K016KК678', 1, 1, 1),
('M017MМ901', 2, 2, 2),
('O018OО234', 3, 3, 3),
('P019PР567', 4, 4, 4),
('T020TТ890', 5, 5, 5);


INSERT INTO public."Orders" ("PaitDays", "StartDate", "IsDelay", "Price", "CarId", "StaffId", "ParkingPlaceId") VALUES
(5, '2023-06-01', false, 500.0, 1, 1, 1),
(10, '2023-06-10', false, 1000.0, 2, 2, 2),
(15, '2023-06-15', true, 1500.0, 3, 3, 3),
(20, '2023-06-20', false, 2000.0, 4, 4, 4),
(25, '2023-06-25', true, 2500.0, 5, 5, 5),
(30, '2023-07-01', false, 3000.0, 6, 1, 6),
(35, '2023-07-05', false, 3500.0, 7, 2, 7),
(40, '2023-07-10', true, 4000.0, 8, 3, 8),
(45, '2023-07-15', false, 4500.0, 9, 4, 9),
(50, '2023-07-20', true, 5000.0, 10, 5, 10);
