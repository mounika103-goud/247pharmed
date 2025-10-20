from flask import Blueprint, jsonify, request
from datetime import datetime

medicines_bp = Blueprint('medicines', __name__)

# Sample data - Replace with database
medicines_data = [
    {
        "id": 1,
        "name": "Paracetamol 500mg",
        "brand": "Dolo",
        "category": "Pain Relief",
        "image": "paracetamol.jpg",
        "description": "For fever and mild to moderate pain",
        "price": 25.50,
        "stock": 100
    },
    # Add more medicines...
]

alternatives_data = {
    1: [2, 3],  # Dolo 500 alternatives: Crocin 500, Panadol
    2: [1, 3],  # Crocin alternatives
    3: [1, 2]   # Panadol alternatives
}

@medicines_bp.route('/api/medicines/search', methods=['GET'])
def search_medicines():
    query = request.args.get('q', '').lower()
    if len(query) < 2:
        return jsonify([])
    
    results = [
        medicine for medicine in medicines_data
        if query in medicine['name'].lower() or
           query in medicine['brand'].lower() or
           query in medicine['category'].lower()
    ]
    
    return jsonify(results)

@medicines_bp.route('/api/medicines/alternatives/<int:medicine_id>', methods=['GET'])
def get_alternatives(medicine_id):
    alternative_ids = alternatives_data.get(medicine_id, [])
    alternatives = [
        medicine for medicine in medicines_data
        if medicine['id'] in alternative_ids
    ]
    return jsonify(alternatives)

@medicines_bp.route('/api/medicines/filter', methods=['POST'])
def filter_medicines():
    filters = request.json
    results = medicines_data
    
    if filters.get('categories'):
        results = [m for m in results if m['category'] in filters['categories']]
    
    if filters.get('brands'):
        results = [m for m in results if m['brand'] in filters['brands']]
        
    return jsonify(results)
