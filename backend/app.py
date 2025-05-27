from flask import Flask, request, jsonify, Blueprint
from backend.databases.db import init_db, db
from backend.models.gebruiker import Gebruiker
import os
from flask_session import Session
from flask import session
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash, check_password_hash
from backend.models.bron import Bron
from backend.models.tag import Tag
from backend.models.blocked import BlockedEmail
from flask_cors import CORS
from backend.models.favorites import Favoriet


sources_bp = Blueprint('sources', __name__)
favorieten_bp = Blueprint('favorieten', __name__)

app = Flask(__name__)
load_dotenv()
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv("DATABASE_URL")
init_db(app)
CORS(app, origins='*')
app.secret_key = "acces"
app.config["SESSION_TYPE"] = "filesystem"
Session(app)

@app.route('/me', methods=['GET'])
def get_me():
    if 'user' not in session:
        return jsonify({"message": "Geen ingelogd user."}), 401
    user = Gebruiker.query.filter_by(email=session['user']).first()
    return jsonify({
        "email": user.email,
        "displaynaam": user.displaynaam,
        "rol": session.get('role')
    }), 200

@sources_bp.route('/sources', methods=['GET'])
def get_sources():
    bronnen = Bron.query.all()
    result = []
    for b in bronnen:
        result.append({
            "id": b.id,
            "user": b.gebruiker.displaynaam if b.gebruiker else "Onbekend",
            "time": b.aangemaakt_op.strftime("%H:%M") if b.aangemaakt_op else "onbekend",
            "title": b.titel,
            "description": b.beschrijving,
            "tags": [tag.naam for tag in b.tags],
            "likes": b.like,
            "dislikes": b.dislike,
            "userReaction": None  # Later kun je dit koppelen aan login
        })
    return jsonify(result), 200

@app.route('/tags', methods=['GET'])
def get_tags():
    tags = Tag.query.all()
    return jsonify([{'id': t.id, 'name': t.naam} for t in tags]), 200

@app.route('/add-source', methods=['POST'])
def add_source():
    data = request.get_json()

    titel = data.get('titel')
    bron_type = data.get('type')
    if not titel:
        return jsonify({"error": "Titel is verplicht."}), 400
    if not bron_type:
        return jsonify({"error": "Bron type is verplicht."}), 400

    bron = Bron(
        gebruiker_id=1, #later veranderen
        titel=titel,
        beschrijving=data.get('beschrijving'),
        type=bron_type,
        url=data.get('url'),
        isbn=data.get('isbn'),
        afbeelding_url="https://example.com/nier.jpg" #later weghalen
    )
    tag_ids= data.get('tags', [])
    if tag_ids:
        tags = Tag.query.filter(Tag.id.in_(tag_ids)).all()
        if len(tags) != len(tag_ids):
            return jsonify({"message": f"Tag bestaat niet."}), 400
        bron.tags = tags
    db.session.add(bron)
    db.session.commit()
    return jsonify({"message": "Bron succesvol toegevoegd"}), 201

@app.route('/register', methods=['POST'])
def create_user():
    data = request.get_json()
    wachtwoord = data.get('wachtwoord')
    displaynaam = data.get('displaynaam')
    email = data.get('email')
    if not wachtwoord:
        return jsonify({"message": "Wachtwoord ontbreekt"}), 400
    if Gebruiker.query.filter_by(displaynaam=displaynaam).first():
        return jsonify({"message": "Deze profielnaam is al in gebruik"}), 409
    if Gebruiker.query.filter_by(email=email).first():
        return jsonify({"message": "Deze e-mail is al in gebruik"}), 409
    user_is_admin = session.get('is_admin', False)
    if user_is_admin:
        is_admin = data.get('is_admin', False)
    else:
        is_admin = False
    new_user = Gebruiker(
        email=data.get('email'),
        wachtwoord_hash=generate_password_hash(wachtwoord),
        displaynaam=data.get('displaynaam')
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({
        "message": "Gebruiker toegevoegd"
    }), 201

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

    session['user'] = gebruiker.email
    session['role'] = "admin" if gebruiker.is_admin else "user"

    return jsonify({
        "message": "Succesvol ingelogd",
        "user": {
            "email": gebruiker.email,
            "displaynaam": gebruiker.displaynaam,
            "rol": session['role']
        }
    }), 200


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

@app.route('/user/<int:user_id>', methods=['GET'])
def get_user_profile(user_id):
    gebruiker = Gebruiker.query.get(user_id)

    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    return jsonify({
        "user_id": gebruiker.id,
        "displaynaam": gebruiker.displaynaam,
        "email": gebruiker.email,
        "is_admin": gebruiker.is_admin,
    }), 200

@app.route('/account', methods=['POST'])
def update_account():
    data = request.get_json()
    email = data.get('email')
    current_displaynaam = data.get('current_displaynaam')
    new_displaynaam = data.get('new_displaynaam')
    current_password = data.get('current_password')
    new_password = data.get('new_password')

    # checken of juiste gebruiker is die naam/wachtwoord wil aanpassen.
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

@app.route('/block-user', methods=['POST'])
def block_user():
    if session.get('role') != 'admin':
        return jsonify({"message": "Geen toegang tot deze functie."}), 403
    data = request.get_json()
    email = data.get('email')
    reden = data.get('reden')
    blocked = BlockedEmail(email=email, reden=reden)
    db.session.add(blocked)
    db.session.commit()
    return jsonify({"message": "Gebruiker geblokkeerd"}), 201

@app.route('/blocked-users', methods=['GET'])
def blocked_users():
    email=request.args.get('email')
    if not email:
        return jsonify({"isBlocked": False})
    blocked = BlockedEmail.query.filter_by(email=email).first() is not None
    return jsonify({"isBlocked": blocked})

@app.route('/unblock-user', methods=['POST'])
def unblock_user():
    if session.get('role') != 'admin':
        return jsonify({"message": "Geen toegang tot deze functie."}), 403
    data = request.get_json()
    email = data.get('email')
    if not email:
        return jsonify({"message": "Email niet gevonden"}), 400
    blocked = BlockedEmail.query.filter_by(email=email).first()
    if not blocked:
        return jsonify({"message": "Gebruiker niet geblokkeerd"}), 404
    db.session.delete(blocked)
    db.session.commit()
    return jsonify({"message": "Gebruiker gedeblokkeerd"}), 200

@favorieten_bp.route('/favorites/<int:gebruiker_id>', methods=['GET'])
def get_favorites(gebruiker_id):
    favorieten = Favoriet.query.filter_by(gebruiker_id=gebruiker_id).all()
    result = []

    for f in favorieten:
        bron = f.bron
        result.append({
            "id": bron.id,
            "user": bron.gebruiker.displaynaam if bron.gebruiker else "Onbekend",
            "time": bron.timestamp.strftime("%Y-%m-%d %H:%M") if bron.timestamp else None,
            "title": bron.titel,
            "description": bron.beschrijving,
            "tags": [tag.naam for tag in bron.tags],
            "likes": bron.likes,
            "dislikes": bron.dislikes,
            "userReaction": None,
            "isFavorite": True
        })

    return jsonify(result), 200

@favorieten_bp.route('/favorites/<int:gebruiker_id>/<int:bron_id>', methods=['DELETE'])
def delete_favorite(gebruiker_id, bron_id):
    favoriet = Favoriet.query.filter_by(gebruiker_id=gebruiker_id, bron_id=bron_id).first()
    if favoriet:
        db.session.delete(favoriet)
        db.session.commit()
        return jsonify({"message": "Bron verwijderd"}), 200
    return jsonify({"message": "Bron niet gevonden"}), 404

app.register_blueprint(sources_bp)
app.register_blueprint(favorieten_bp)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)
