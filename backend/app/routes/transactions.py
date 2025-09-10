from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..models import db, Transaction

transactions_bp = Blueprint("transactions_bp", __name__)

# Create Transaction
@transactions_bp.route("/", methods=["POST"])
@jwt_required()
def add_transaction():
    data = request.get_json()
    user_id = get_jwt_identity()
    transaction = Transaction(
        type=data.get("type"),
        category=data.get("category"),
        amount=data.get("amount"),
        user_id=user_id
    )
    db.session.add(transaction)
    db.session.commit()
    return jsonify({"msg": "Transaction added", "id": transaction.id}), 201

# Get all transactions for current user
@transactions_bp.route("/", methods=["GET"])
@jwt_required()
def get_transactions():
    user_id = get_jwt_identity()
    transactions = Transaction.query.filter_by(user_id=user_id).all()
    return jsonify([{
        "id": t.id,
        "type": t.type,
        "category": t.category,
        "amount": t.amount,
        "date": t.date
    } for t in transactions])

# Update transaction
@transactions_bp.route("/<int:id>", methods=["PUT"])
@jwt_required()
def update_transaction(id):
    user_id = get_jwt_identity()
    transaction = Transaction.query.get_or_404(id)
    if transaction.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403

    data = request.get_json()
    transaction.type = data.get("type", transaction.type)
    transaction.category = data.get("category", transaction.category)
    transaction.amount = data.get("amount", transaction.amount)
    db.session.commit()
    return jsonify({"msg": "Transaction updated"})

# Delete transaction
@transactions_bp.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_transaction(id):
    user_id = get_jwt_identity()
    transaction = Transaction.query.get_or_404(id)
    if transaction.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403

    db.session.delete(transaction)
    db.session.commit()
    return jsonify({"msg": "Transaction deleted"})
