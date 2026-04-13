from flask import Flask, request, jsonify
from flask_cors import CORS
from database import Database, init_database
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Initialize database on startup
init_database()

# Create database instance (no parameters needed for SQLite)
db = Database()

@app.route('/api/health', methods=['GET'])
def health_check():
    if db.connect():
        db.close()
        return jsonify({'status': 'healthy'}), 200
    return jsonify({'status': 'unhealthy'}), 500

@app.route('/api/reservations', methods=['POST'])
def create_reservation():
    data = request.json
    
    # Validate required fields
    required_fields = ['name', 'email', 'time_slot', 'guests']
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'Missing field: {field}'}), 400
    
    try:
        # Connect to database
        if not db.connect():
            return jsonify({'error': 'Database connection failed'}), 500
        
        # Check availability
        time_slot = data['time_slot'].replace('Z', '+00:00')
        available, available_count = db.check_availability(time_slot, data['guests'])
        
        if not available:
            db.close()
            return jsonify({
                'success': False, 
                'message': f'Sorry, no tables available at this time. Only {available_count} tables remaining.'
            }), 200
        
        # Get or create customer
        customer_id = db.get_or_create_customer(
            data['name'],
            data['email'],
            data.get('phone', ''),
            data.get('newsletter', False)
        )
        
        # Create reservation
        reservation_id, message = db.create_reservation(
            customer_id,
            time_slot,
            data['guests']
        )
        
        db.close()
        
        if reservation_id:
            return jsonify({'success': True, 'message': message, 'reservation_id': reservation_id}), 201
        else:
            return jsonify({'success': False, 'message': message}), 200
            
    except Exception as e:
        db.close()
        return jsonify({'error': str(e)}), 500

@app.route('/api/newsletter', methods=['POST'])
def subscribe_newsletter():
    data = request.json
    
    if 'email' not in data:
        return jsonify({'error': 'Email is required'}), 400
    
    if not db.connect():
        return jsonify({'error': 'Database connection failed'}), 500
    
    success, message = db.subscribe_newsletter(data['email'])
    db.close()
    
    if success:
        return jsonify({'success': True, 'message': message}), 201
    else:
        return jsonify({'success': False, 'error': message}), 400

@app.route('/api/availability', methods=['POST'])
def check_availability():
    data = request.json
    
    if 'time_slot' not in data or 'guests' not in data:
        return jsonify({'error': 'Missing required fields'}), 400
    
    if not db.connect():
        return jsonify({'error': 'Database connection failed'}), 500
    
    time_slot = data['time_slot'].replace('Z', '+00:00')
    available, available_count = db.check_availability(time_slot, data['guests'])
    
    db.close()
    
    return jsonify({
        'available': available,
        'available_tables': available_count,
        'message': f'{available_count} tables available' if available else 'No tables available'
    })

if __name__ == '__main__':
    print("Starting Café Fausse Backend Server...")
    print("Server running on http://localhost:5000")
    app.run(debug=True, port=5000)