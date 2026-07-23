


-- Melakukan Pengecekkan Data
SELECT * FROM tasks;
SELECT * FROM tasks_history;
SELECT * FROM users;
SELECT * FROM global_benchmark_dataset;
SELECT * FROM pgmigrations;
-- Melakukan Pengecekkan Data

-- Melihat Kolom yang tersedia 
-- Tabel 'tasks'
SELECT 
    column_name, 
    data_type, 
    character_maximum_length 
FROM 
    information_schema.columns 
WHERE 
    table_name = 'tasks';

-- Tabel 'tasks_history'
SELECT 
    column_name, 
    data_type, 
    character_maximum_length 
FROM 
    information_schema.columns 
WHERE 
    table_name = 'tasks_history';

-- Tabel 'users'
SELECT 
    column_name, 
    data_type, 
    character_maximum_length 
FROM 
    information_schema.columns 
WHERE 
    table_name = 'users';
	
-- Tabel 'global_benchmark_dataset'
SELECT 
    column_name, 
    data_type, 
    character_maximum_length 
FROM 
    information_schema.columns 
WHERE 
    table_name = 'global_benchmark_dataset';
	
-- Tabel 'pgmigrations'
SELECT 
    column_name, 
    data_type, 
    character_maximum_length 
FROM 
    information_schema.columns 
WHERE 
    table_name = 'users';
-- Melihat Kolom yang tersedia 

-- Data sementara
INSERT INTO users (username, email, password) 
VALUES ('Peneliti Cerdas', 'peneliti@smarttodo.com', 'passwordrahasia123');
-- Data sementara

-- Menghapus data pada ketiga tabel
TRUNCATE TABLE
    tasks_history,
    tasks,
    users
RESTART IDENTITY CASCADE;
-- Menghapus data pada ketiga tabel

-- Menghapus data (namun mempertahankan 'users')
TRUNCATE TABLE
    tasks_history,
    tasks
RESTART IDENTITY CASCADE;
-- Menghapus data (namun mempertahankan 'users')

-- Menghapus data berdasarkan user tertentu
DELETE FROM tasks
WHERE user_id = 'Masukkan ID disini';

DELETE FROM tasks_history
WHERE user_id = 'Masukkan ID disini';
-- Menghapus data berdasarkan user tertentu

-- Reset id data
ALTER SEQUENCE tasks_id_seq RESTART WITH 1;
-- Reset id data

DELETE FROM users;

-- Membuat Tabel global_benchmark_dataset
CREATE TABLE global_benchmark_dataset (
    task_id SERIAL PRIMARY KEY,
    difficulty INT NOT NULL,
    priority_score INT NOT NULL,
    user_estimated_time INT,
    actual_time INT NOT NULL
);


SELECT * FROM global_benchmark_dataset;

-- Menambahkan kolom baru sebagai keterangan sumber nilai prediksi waktu
ALTER TABLE tasks
ADD COLUMN prediction_source VARCHAR(20) NOT NULL DEFAULT 'user';

ALTER TABLE tasks_history
ADD COLUMN prediction_source VARCHAR(20) NOT NULL DEFAULT 'user';

-- Merubah Tipe Data pada kolom predicted_time
ALTER TABLE tasks
ALTER COLUMN predicted_time TYPE NUMERIC(10,2)
USING predicted_time::NUMERIC;

ALTER TABLE tasks_history
ALTER COLUMN predicted_time TYPE NUMERIC(10,2)
USING predicted_time::NUMERIC;

-- Merubah Peraturan Kolom deadline
ALTER TABLE tasks
ALTER COLUMN deadline DROP NOT NULL;

ALTER TABLE tasks_history
ALTER COLUMN deadline DROP NOT NULL;

-- Merubah Peraturan Kolom Estimasi Waktu Pengguna
ALTER TABLE tasks
ALTER COLUMN user_estimated_time DROP NOT NULL;

ALTER TABLE tasks_history
ALTER COLUMN user_estimated_time DROP NOT NULL;
