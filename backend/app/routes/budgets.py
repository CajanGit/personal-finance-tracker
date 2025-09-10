from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..models import db, Budget

budgets_bp = Blueprint("budgets_bp", __name__)

# Create Budget
@budgets_bp.route("/", methods=["POST"])
@jwt_required()
def add_budget():
    data = request.get_json()
    user_id = get_jwt_identity()
    budget = Budget(
        category=data.get("category"),
        amount=data.get("amount"),
        user_id=user_id
    )
    db.session.add(budget)
    db.session.commit()
    return jsonify({"msg": "Budget added", "id": budget.id}), 201

# Get all budgets for current user
@budgets_bp.route("/", methods=["GET"])
@jwt_required()
def get_budgets():
    user_id = get_jwt_identity()
    budgets = Budget.query.filter_by(user_id=user_id).all()
    return jsonify([{
        "id": b.id,
        "category": b.category,
        "amount": b.amount
    } for b in budgets])

# Update budget
@budgets_bp.route("/<int:id>", methods=["PUT"])
@jwt_required()
def update_budget(id):
    user_id = get_jwt_identity()
    budget = Budget.query.get_or_404(id)
    if budget.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403

    data = request.get_json()
    budget.category = data.get("category", budget.category)
    budget.amount = data.get("amount", budget.amount)
    db.session.commit()
    return jsonify({"msg": "Budget updated"})

# Delete budget
@budgets_bp.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_budget(id):
    user_id = get_jwt_identity()
    budget = Budget.query.get_or_404(id)
    if budget.user_id != user_id:
        return jsonify({"msg": "Unauthorized"}), 403

    db.session.delete(budget)
    db.session.commit()
    return jsonify({"msg": "Budget deleted"})
