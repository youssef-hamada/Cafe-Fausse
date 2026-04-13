# setup-db.ps1
Write-Host "Setting up Café Fausse Database..." -ForegroundColor Green

# PostgreSQL connection parameters
$PG_USER = "postgres"
$PG_PASSWORD = "postgres"  # Change to your actual password
$PG_DATABASE = "cafe_fausse"

# Set password environment variable temporarily
$env:PGPASSWORD = $PG_PASSWORD

# Path to psql
$PSQL_PATH = "C:\Program Files\PostgreSQL\16\bin\psql.exe"

# Check if psql exists
if (-not (Test-Path $PSQL_PATH)) {
    Write-Host "PostgreSQL not found at $PSQL_PATH" -ForegroundColor Red
    Write-Host "Please check your PostgreSQL installation path" -ForegroundColor Yellow
    exit 1
}

# Create database
Write-Host "Creating database..." -ForegroundColor Yellow
& $PSQL_PATH -U $PG_USER -c "CREATE DATABASE $PG_DATABASE;" 2>$null

# Run SQL commands
Write-Host "Creating tables..." -ForegroundColor Yellow
& $PSQL_PATH -U $PG_USER -d $PG_DATABASE << EOF
CREATE TABLE IF NOT EXISTS customers (
    customer_id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email_address VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20),
    newsletter_signup BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS reservations (
    reservation_id SERIAL PRIMARY KEY,
    customer_id INTEGER REFERENCES customers(customer_id) ON DELETE CASCADE,
    time_slot TIMESTAMP NOT NULL,
    table_number INTEGER NOT NULL,
    number_of_guests INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_reservations_time_slot ON reservations(time_slot);

\dt
EOF

Write-Host "Database setup complete!" -ForegroundColor Green

# Clear password environment variable
Remove-Item Env:PGPASSWORD