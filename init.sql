-- Users Table
CREATE TABLE IF NOT EXISTS Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('client', 'freelancer')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Freelancer Profiles
CREATE TABLE IF NOT EXISTS Freelancer_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE REFERENCES Users(id) ON DELETE CASCADE,
    title VARCHAR(255),
    skills TEXT,
    portfolio_url VARCHAR(255),
    experience_years INTEGER,
    rating DECIMAL(3,2) DEFAULT 0.00,
    hourly_rate DECIMAL(10,2)
);

-- Client Profiles
CREATE TABLE IF NOT EXISTS Client_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER UNIQUE REFERENCES Users(id) ON DELETE CASCADE,
    company_name VARCHAR(255),
    industry VARCHAR(255),
    website VARCHAR(255)
);

-- Services (Marketplace)
CREATE TABLE IF NOT EXISTS Services (
    id SERIAL PRIMARY KEY,
    freelancer_id INTEGER REFERENCES Freelancer_profiles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    delivery_time VARCHAR(255) NOT NULL
);

-- Projects (Posted by Clients)
CREATE TABLE IF NOT EXISTS Projects (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES Client_profiles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    budget VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Orders
CREATE TABLE IF NOT EXISTS Orders (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id) ON DELETE SET NULL,
    freelancer_id INTEGER REFERENCES Freelancer_profiles(id) ON DELETE CASCADE,
    client_id INTEGER REFERENCES Client_profiles(id) ON DELETE CASCADE,
    price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'delivered', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Messages
CREATE TABLE IF NOT EXISTS Messages (
    id SERIAL PRIMARY KEY,
    sender_id INTEGER REFERENCES Users(id) ON DELETE CASCADE,
    receiver_id INTEGER REFERENCES Users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Reviews
CREATE TABLE IF NOT EXISTS Reviews (
    id SERIAL PRIMARY KEY,
    order_id INTEGER UNIQUE REFERENCES Orders(id) ON DELETE CASCADE,
    client_id INTEGER REFERENCES Client_profiles(id) ON DELETE CASCADE,
    freelancer_id INTEGER REFERENCES Freelancer_profiles(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT
);

-- Payments
CREATE TABLE IF NOT EXISTS Payments (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES Orders(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded')),
    payment_method VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
