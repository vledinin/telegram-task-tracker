-- Create users table
CREATE TABLE users (
                       id SERIAL PRIMARY KEY,
                       telegram_id BIGINT UNIQUE NOT NULL,
                       username TEXT,
                       first_name TEXT,
                       created_at TIMESTAMP DEFAULT NOW()
);

-- Create tasks table
CREATE TABLE tasks (
                       id SERIAL PRIMARY KEY,
                       user_id INTEGER NOT NULL,
                       title TEXT NOT NULL,
                       is_done BOOLEAN DEFAULT FALSE,
                       created_at TIMESTAMP DEFAULT NOW(),
                       due_date TIMESTAMP,
                       priority VARCHAR(10) DEFAULT 'medium',
                       category VARCHAR(50) DEFAULT 'other',
                       CONSTRAINT fk_user
                           FOREIGN KEY (user_id)
                               REFERENCES users(id)
                               ON DELETE CASCADE
);
