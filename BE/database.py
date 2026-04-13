import sqlite3
import random
from datetime import datetime
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'cafe_fausse.db')

class Database:
    def __init__(self, **kwargs):
        # SQLite doesn't need connection parameters
        self.conn = None
    
    def connect(self):
        try:
            self.conn = sqlite3.connect(DB_PATH)
            self.conn.row_factory = sqlite3.Row
            return True
        except Exception as e:
            print(f"Database connection error: {e}")
            return False
    
    def get_cursor(self):
        if self.conn:
            return self.conn.cursor()
        return None
    
    def commit(self):
        if self.conn:
            self.conn.commit()
    
    def close(self):
        if self.conn:
            self.conn.close()
    
    def get_or_create_customer(self, name, email, phone, newsletter):
        cursor = self.get_cursor()
        
        # Check if customer exists
        cursor.execute(
            "SELECT customer_id FROM customers WHERE email_address = ?",
            (email,)
        )
        customer = cursor.fetchone()
        
        if customer:
            customer_id = customer[0]
            # Update newsletter preference
            cursor.execute(
                "UPDATE customers SET newsletter_signup = ? WHERE customer_id = ?",
                (1 if newsletter else 0, customer_id)
            )
        else:
            # Create new customer
            cursor.execute(
                """INSERT INTO customers (customer_name, email_address, phone_number, newsletter_signup) 
                   VALUES (?, ?, ?, ?)""",
                (name, email, phone, 1 if newsletter else 0)
            )
            customer_id = cursor.lastrowid
        
        self.commit()
        cursor.close()
        return customer_id
    
    def check_availability(self, time_slot, guests):
        cursor = self.get_cursor()
        
        # Count reservations for the given time slot
        cursor.execute(
            "SELECT COUNT(*) as count FROM reservations WHERE time_slot = ?",
            (time_slot,)
        )
        result = cursor.fetchone()
        
        total_tables = 30
        reserved_count = result[0] if result else 0
        available_tables = total_tables - reserved_count
        
        cursor.close()
        return available_tables > 0, available_tables
    
    def create_reservation(self, customer_id, time_slot, guests):
        cursor = self.get_cursor()
        
        # Check availability again to prevent race conditions
        cursor.execute(
            "SELECT COUNT(*) as count FROM reservations WHERE time_slot = ?",
            (time_slot,)
        )
        result = cursor.fetchone()
        reserved_count = result[0] if result else 0
        
        if reserved_count >= 30:
            cursor.close()
            return None, "No tables available for this time slot"
        
        # Get existing table numbers for this time slot
        cursor.execute(
            "SELECT table_number FROM reservations WHERE time_slot = ?",
            (time_slot,)
        )
        existing_tables = [row[0] for row in cursor.fetchall()]
        
        # Assign random available table
        all_tables = set(range(1, 31))
        available_tables = list(all_tables - set(existing_tables))
        
        if not available_tables:
            cursor.close()
            return None, "No tables available"
        
        table_number = random.choice(available_tables)
        
        # Create reservation
        cursor.execute(
            """INSERT INTO reservations (customer_id, time_slot, table_number, number_of_guests) 
               VALUES (?, ?, ?, ?)""",
            (customer_id, time_slot, table_number, guests)
        )
        reservation_id = cursor.lastrowid
        
        self.commit()
        cursor.close()
        
        return reservation_id, f"Reservation confirmed! Table {table_number} assigned."
    
    def subscribe_newsletter(self, email):
        cursor = self.get_cursor()
        
        try:
            # Check if email exists
            cursor.execute(
                "SELECT customer_id FROM customers WHERE email_address = ?",
                (email,)
            )
            customer = cursor.fetchone()
            
            if customer:
                cursor.execute(
                    "UPDATE customers SET newsletter_signup = 1 WHERE customer_id = ?",
                    (customer[0],)
                )
            else:
                cursor.execute(
                    """INSERT INTO customers (customer_name, email_address, newsletter_signup) 
                       VALUES (?, ?, 1)""",
                    ("Newsletter Subscriber", email)
                )
            
            self.commit()
            cursor.close()
            return True, "Successfully subscribed to newsletter!"
        except Exception as e:
            cursor.close()
            return False, str(e)

def init_database():
    """Initialize the database with tables"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Create customers table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS customers (
            customer_id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            email_address TEXT NOT NULL UNIQUE,
            phone_number TEXT,
            newsletter_signup INTEGER DEFAULT 0
        )
    ''')
    
    # Create reservations table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS reservations (
            reservation_id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER,
            time_slot TEXT NOT NULL,
            table_number INTEGER NOT NULL,
            number_of_guests INTEGER NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
        )
    ''')
    
    # Create index
    cursor.execute('''
        CREATE INDEX IF NOT EXISTS idx_reservations_time_slot 
        ON reservations(time_slot)
    ''')
    
    conn.commit()
    conn.close()
    print("Database initialized successfully!")