import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT

# Database connection parameters
DB_NAME = "cafe_fausse"
DB_USER = "postgres"
DB_PASSWORD = "youssef0100554710"  # Change this to your actual password
DB_HOST = "localhost"
DB_PORT = "5432"

def create_database():
    """Create the database if it doesn't exist"""
    try:
        # Connect to default postgres database
        conn = psycopg2.connect(
            dbname="postgres",
            user=DB_USER,
            password=DB_PASSWORD,
            host=DB_HOST,
            port=DB_PORT
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        cur = conn.cursor()
        
        # Check if database exists
        cur.execute(f"SELECT 1 FROM pg_catalog.pg_database WHERE datname = '{DB_NAME}'")
        exists = cur.fetchone()
        
        if not exists:
            cur.execute(f"CREATE DATABASE {DB_NAME}")
            print(f"Database '{DB_NAME}' created successfully!")
        else:
            print(f"Database '{DB_NAME}' already exists.")
        
        cur.close()
        conn.close()
        return True
        
    except Exception as e:
        print(f"Error creating database: {e}")
        return False

def create_tables():
    """Create tables in the database"""
    try:
        conn = psycopg2.connect(
            dbname=DB_NAME,
            user=DB_USER,
            password=DB_PASSWORD,
            host=DB_HOST,
            port=DB_PORT
        )
        cur = conn.cursor()
        
        # Create customers table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS customers (
                customer_id SERIAL PRIMARY KEY,
                customer_name VARCHAR(100) NOT NULL,
                email_address VARCHAR(255) NOT NULL UNIQUE,
                phone_number VARCHAR(20),
                newsletter_signup BOOLEAN DEFAULT FALSE
            )
        """)
        print("Customers table created/verified.")
        
        # Create reservations table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS reservations (
                reservation_id SERIAL PRIMARY KEY,
                customer_id INTEGER REFERENCES customers(customer_id) ON DELETE CASCADE,
                time_slot TIMESTAMP NOT NULL,
                table_number INTEGER NOT NULL,
                number_of_guests INTEGER NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        print("Reservations table created/verified.")
        
        # Create index
        cur.execute("""
            CREATE INDEX IF NOT EXISTS idx_reservations_time_slot 
            ON reservations(time_slot)
        """)
        print("Index created/verified.")
        
        conn.commit()
        cur.close()
        conn.close()
        print("\nDatabase setup completed successfully!")
        return True
        
    except Exception as e:
        print(f"Error creating tables: {e}")
        return False

if __name__ == "__main__":
    print("Setting up Café Fausse Database...")
    print("-" * 40)
    
    if create_database():
        if create_tables():
            print("\n✓ Database is ready to use!")
        else:
            print("\n✗ Failed to create tables.")
    else:
        print("\n✗ Failed to create database.")