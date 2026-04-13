-- Create Customers Table
CREATE TABLE IF NOT EXISTS customers (
    customer_id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email_address VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20),
    newsletter_signup BOOLEAN DEFAULT FALSE
);

-- Create Reservations Table
CREATE TABLE IF NOT EXISTS reservations (
    reservation_id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(customer_id) ON DELETE CASCADE,
    time_slot TIMESTAMP NOT NULL,
    table_number INTEGER NOT NULL,
    number_of_guests INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Index for availability checks
CREATE INDEX idx_reservations_time_slot ON reservations(time_slot);

-- Insert sample newsletter subscribers (optional)
INSERT INTO customers (customer_name, email_address, newsletter_signup) VALUES
    ('John Doe', 'john.doe@example.com', TRUE),
    ('Jane Smith', 'jane.smith@example.com', TRUE);