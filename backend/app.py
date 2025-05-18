from flask import Flask, request, jsonify, Blueprint
from backend.databases.db import init_db, db
from models.gebruiker import Gebruiker
import os
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash, check_password_hash
from models.bron import Bron
from datetime import datetime
from flask_cors import CORS

sources_bp = Blueprint('sources', __name__)

app = Flask(__name__)
load_dotenv()
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv("DATABASE_URL")
init_db(app)
CORS(app, origins=["http://localhost:8081"], supports_credentials=True)

@sources_bp.route('/sources', methods=['GET'])
def get_sources():
    bronnen = Bron.query.all()
    result = []
    for b in bronnen:
        result.append({
            "id": b.id,
            "user": b.gebruiker_displaynaam,
            "time": b.timestamp.strftime("%H:%M"),
            "title": b.titel,
            "description": b.omschrijving,
            "tags": b.tags.split(","),
            "likes": b.likes,
            "dislikes": b.dislikes,
            "userReaction": None  # Later kun je dit koppelen aan login
        })
    return jsonify(result), 200


@sources_bp.route('/sources', methods=['POST'])
def add_source():
    data = request.get_json()
    bron = Bron(
        gebruiker_displaynaam=data.get('user'),
        titel=data.get('title'),
        omschrijving=data.get('description'),
        tags=",".join(data.get('tags', [])),
        likes=0,
        dislikes=0,
        timestamp=datetime.utcnow()
    )
    db.session.add(bron)
    db.session.commit()
    return jsonify({"message": "Bron succesvol toegevoegd"}), 201

@app.route('/register', methods=['POST'])
def create_user():
    data = request.get_json()
    wachtwoord = data.get('wachtwoord')
    if not wachtwoord:
        return jsonify({"message": "Wachtwoord ontbreekt"}), 400
    new_user = Gebruiker(
        email=data.get('email'),
        wachtwoord_hash=generate_password_hash(wachtwoord),
        displaynaam=data.get('displaynaam'),
        is_admin=data.get('is_admin', False)
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({
        "message": "Gebruiker toegevoegd"
    }), 201

@app.route('/profile', methods=['GET'])
def get_user():
    email = request.args.get('email')
    gebruiker = Gebruiker.query.filter_by(email=email).first()
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    return jsonify({
        "email": gebruiker.email,
        "displaynaam": gebruiker.displaynaam,
        "is_admin": gebruiker.is_admin,
    }), 200

@app.route('/info', methods=['GET'])
def get_user_info():
    email = request.args.get('email')
    gebruiker = Gebruiker.query.filter_by(email=email).first()
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    return jsonify({
        "email": gebruiker.email,
        "displaynaam": gebruiker.displaynaam,
        "is_admin": gebruiker.is_admin,
        "aangemaakt_op": gebruiker.aangemaakt_op.isoformat() if gebruiker.aangemaakt_op else None
    }), 200

@app.route('/account', methods=['POST'])
def update_account():
    data = request.get_json()
    email = data.get('email')
    current_displaynaam = data.get('current_displaynaam')
    new_displaynaam = data.get('new_displaynaam')
    current_password = data.get('current_password')
    new_password = data.get('new_password')

    # checken of juiste gebruiker is die naam/wachtwoord wilt aanpassen .
    gebruiker = Gebruiker.query.filter_by(email=email).first()
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    if gebruiker.displaynaam != current_displaynaam:
        return jsonify({"message": "Huidige displaynaam klopt niet."}), 400
    if not check_password_hash(gebruiker.wachtwoord_hash, current_password):
        return jsonify({"message": "Huidig wachtwoord is onjuist."}), 400
    if new_displaynaam and new_displaynaam.strip() != "":
        gebruiker.displaynaam = new_displaynaam
    if new_password and new_password.strip() != "":
        gebruiker.wachtwoord_hash = generate_password_hash(new_password)
    db.session.commit()
    return jsonify({"message": "Accountgegevens succesvol bijgewerkt."}), 200


@app.route('/login', methods=['POST'])
def login_user():
    data = request.get_json()
    email = data.get('email')
    wachtwoord = data.get('wachtwoord')
    gebruiker = Gebruiker.query.filter_by(email=email).first()
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    if not check_password_hash(gebruiker.wachtwoord_hash, wachtwoord):
        return jsonify({"message": "Wachtwoord is onjuist."}), 404
    return jsonify({
        "message": "Succesvol ingelogd",
        "user": {
            "email": gebruiker.email,
            "displaynaam": gebruiker.displaynaam,
        }
    }), 200


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)
