from flask import Flask, request, jsonify
from db import init_db, db, add_testdata
from gebruiker import Gebruiker
import os
from dotenv import load_dotenv
from password_hashing import check_password, hash_password
from bron import Bron
from tag import Tag
from blocked import BlockedEmail
from flask_cors import CORS
from favorites import Favoriet, Reactie
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity, get_jwt


app = Flask(__name__)
load_dotenv()
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv("DATABASE_URL")
init_db(app)
CORS(app, origins="*", allow_headers=["Content-Type", "Authorization"])
app.config['JWT_SECRET_KEY'] = "supergeheim"
jwt = JWTManager(app)

with app.app_context():
    if not Gebruiker.query.first():
        add_testdata()

@app.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    user_id = get_jwt_identity()
    claims = get_jwt()
    user = Gebruiker.query.get(user_id)
    return jsonify({
        "id": user.id,
        "email": user.email,
        "displaynaam": user.displaynaam,
        "rol": claims.get('role')
    }), 200

@app.route('/sources', methods=['GET'])
@jwt_required()
def get_sources():
    user_id = get_jwt_identity()
    bronnen = Bron.query.all()
    result = []
    for b in bronnen:
        reactie = Reactie.query.filter_by(bron_id=b.id, gebruiker_id=user_id).first()
        user_reactie = reactie.type if reactie else None

        result.append({
            "id": b.id,
            "user": b.gebruiker.displaynaam if b.gebruiker else "Onbekend",
            "user_id": b.gebruiker.id if b.gebruiker else None,
            "time": b.aangemaakt_op.strftime("%H:%M") if b.aangemaakt_op else "onbekend",
            "title": b.titel,
            "description": b.beschrijving,
            "tags": [tag.naam for tag in b.tags],
            "likes": b.like,
            "dislikes": b.dislike,
            "userReaction": user_reactie
        })
    return jsonify(result), 200

@app.route('/tags', methods=['GET'])
def get_tags():
    tags = Tag.query.all()
    return jsonify([{'id': t.id, 'name': t.naam} for t in tags]), 200

@app.route('/add-source', methods=['POST'])
@jwt_required()
def add_source():
    user_id = get_jwt_identity()
    data = request.get_json()
    titel = data.get('titel')
    bron_type = data.get('type')
    if not titel:
        return jsonify({"error": "Titel is verplicht."}), 400
    if not bron_type:
        return jsonify({"error": "Bron type is verplicht."}), 400

    bron = Bron(
        gebruiker_id=user_id,
        titel=titel,
        beschrijving=data.get('beschrijving'),
        type=bron_type,
        url=data.get('url'),
        isbn=data.get('isbn'),
        afbeelding_url=data.get('afbeelding')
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
    is_admin = data.get('is_admin', False)
    blocked = BlockedEmail.query.filter_by(email=email).first()

    if blocked:
        return jsonify({"message": "Geblokkeerd e-mailadres"}), 409
    if not wachtwoord:
        return jsonify({"message": "Wachtwoord ontbreekt"}), 400
    if Gebruiker.query.filter_by(displaynaam=displaynaam).first():
        return jsonify({"message": "Deze profielnaam is al in gebruik"}), 409
    if Gebruiker.query.filter_by(email=email).first():
        return jsonify({"message": "Deze e-mail is al in gebruik"}), 409

    new_user = Gebruiker(
        email=data.get('email'),
        wachtwoord_hash=hash_password(wachtwoord),
        displaynaam=data.get('displaynaam'),
        is_admin = is_admin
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
    blocked = BlockedEmail.query.filter_by(email=email).first()
    if blocked:
        return jsonify({"message": "Geblokkeerd e-mailadres"}), 409
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    if not check_password(gebruiker.wachtwoord_hash, wachtwoord):
        return jsonify({"message": "Wachtwoord is onjuist."}), 404

    additional_claims= {"role": "admin" if gebruiker.is_admin else "user"}
    access_token = create_access_token(identity=str(gebruiker.id), additional_claims=additional_claims)

    return jsonify({
        "access_token": access_token,
        "message": "Succesvol ingelogd",
        "user": {
            "id": gebruiker.id,
            "email": gebruiker.email,
            "displaynaam": gebruiker.displaynaam,
            "rol": additional_claims['role']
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

@app.route('/blocked-accounts', methods=['GET'])
def get_all_blocked_accounts():
    try:
        blocked_accounts = BlockedEmail.query.all()
        results = []
        for account in blocked_accounts:
            results.append({
                "email": account.email,
                "reden": account.reden,
                "geblokkeerd_op": account.geblokkeerd_op.isoformat() if account.geblokkeerd_op else None
            })
        return jsonify(results), 200
    except Exception as e:
        print("Fout bij ophalen geblokkeerde accounts:", e)
        return jsonify({"message": "Interne serverfout"}), 500

@app.route('/user/by-email', methods=['GET'])
def get_user_by_email():
    email = request.args.get('email')
    gebruiker = Gebruiker.query.filter_by(email=email).first()
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    return jsonify({
        "id": gebruiker.id,
        "displaynaam": gebruiker.displaynaam,
        "email": gebruiker.email,
        "is_admin": gebruiker.is_admin,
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

@app.route('/update_account', methods=['POST'])
def update_account():
    data = request.get_json()
    email = data.get('email')
    current_displaynaam = data.get('current_displaynaam')
    new_displaynaam = data.get('new_displaynaam')
    current_password = data.get('current_password')
    new_password = data.get('new_password')

    gebruiker = Gebruiker.query.filter_by(email=email).first()
    if not gebruiker:
        return jsonify({"message": "Gebruiker niet gevonden."}), 404
    if new_displaynaam and new_displaynaam.strip() != "":
        if gebruiker.displaynaam != current_displaynaam:
            return jsonify({"message": "Huidige displaynaam klopt niet."}), 400
        gebruiker.displaynaam = new_displaynaam
    if new_password and new_password.strip() != "":
        if not check_password(gebruiker.wachtwoord_hash, current_password):
            return jsonify({"message": "Huidig wachtwoord is onjuist."}), 400
        gebruiker.wachtwoord_hash = hash_password(new_password)
    if not (new_displaynaam or new_password):
        return jsonify({"message": "Geen wijzigingen opgegeven."}), 400

    db.session.commit()
    return jsonify({"message": "Accountgegevens succesvol bijgewerkt."}), 200

@app.before_request
def log_headers():
    print("---- Headers ontvangen ----")
    for key, value in request.headers.items():
        print(f"{key}: {value}")

@app.route('/block-user', methods=['POST'])
@jwt_required()
def block_user():
    claims = get_jwt()
    if claims.get('role') != 'admin':
        return jsonify ({"message": "Geen toegang tot deze functie"}), 403
    try:
        data = request.get_json(force=True)
        print("Ontvangen data:", data)
    except Exception as e:
        return jsonify({"message": "JSON kon niet worden gelezen", "error": str(e)}), 422

    email = data.get('email')
    reden = data.get('reden')
    if not email or not reden:
        return jsonify({"message": "email en reden zijn verplicht"}), 400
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
@jwt_required()
def unblock_user():
    claims = get_jwt()
    if claims.get('role') != 'admin':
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

@app.route('/favorites', methods=['GET'])
@jwt_required()
def get_favorites():
    gebruiker_id = get_jwt_identity()
    favorieten = Favoriet.query.filter_by(gebruiker_id=gebruiker_id).all()
    result = []

    for f in favorieten:
        bron = f.bron
        reactie = Reactie.query.filter_by(gebruiker_id=gebruiker_id, bron_id=bron.id).first()
        user_reactie = reactie.type if reactie else None

        result.append({
            "id": bron.id,
            "user_id": bron.gebruiker_id,
            "user_displaynaam": bron.gebruiker.displaynaam if bron.gebruiker_id else "Onbekend",
            "time": bron.aangemaakt_op.strftime("%Y-%m-%d %H:%M") if bron.aangemaakt_op else None,
            "title": bron.titel,
            "description": bron.beschrijving,
            "tags": [tag.naam for tag in bron.tags],
            "like": bron.like,
            "dislike": bron.dislike,
            "userReaction": user_reactie,
            "isFavorite": True
        })

    return jsonify(result), 200

@app.route('/favorites/<int:gebruiker_id>/<int:bron_id>', methods=['POST'])
@jwt_required()
def add_favorite(gebruiker_id, bron_id):
    gebruiker_id = get_jwt_identity()
    existing = Favoriet.query.filter_by(gebruiker_id=gebruiker_id, bron_id=bron_id).first()
    if existing:
        return jsonify({"message": "Bron staat al in favorieten"}), 409

    favoriet = Favoriet(gebruiker_id=gebruiker_id, bron_id=bron_id)
    db.session.add(favoriet)
    db.session.commit()
    return jsonify({"message": "Bron toegevoegd aan favorieten"}), 201


@app.route('/favorites/<int:gebruiker_id>/<int:bron_id>', methods=['DELETE'])
@jwt_required()
def delete_favorite(gebruiker_id, bron_id):
    gebruiker_id = get_jwt_identity()
    favoriet = Favoriet.query.filter_by(gebruiker_id=gebruiker_id, bron_id=bron_id).first()
    if favoriet:
        db.session.delete(favoriet)
        db.session.commit()
        return jsonify({"message": "Bron verwijderd"}), 200
    return jsonify({"message": "Bron niet gevonden"}), 404

@app.route('/reactions', methods=['POST'])
def reactions():
    data = request.get_json()
    try:
        bron_id = int(data.get('bron_id'))
        user_id = int(data.get('gebruiker_id'))
    except (TypeError, ValueError):
        return jsonify({"error": "Ongeldige bron_id of gebruiker_id"}), 400

    reaction = data.get('reactie')

    print("User ID:", user_id)
    print("Bron ID:", bron_id)
    print("Reaction type:", reaction)

    bron = db.session.get(Bron, bron_id)
    if not bron:
        return jsonify({"error": "Bron niet gevonden"}), 404

    existing_reaction = Reactie.query.filter_by(bron_id=bron_id, gebruiker_id=user_id).first()
    if existing_reaction:
        print("Bestaande reactie gevonden:", existing_reaction.type)
        if existing_reaction.type != reaction:
            if existing_reaction.type == 'like':
                bron.like = max(bron.like - 1, 0)
            elif existing_reaction.type == 'dislike':
                bron.dislike = max(bron.dislike - 1, 0)

            if reaction == 'like':
                bron.like += 1
            elif reaction == 'dislike':
                bron.dislike += 1

            existing_reaction.type = reaction
            print("Reactie geüpdatet")
        else:
            print("Reactie onveranderd, geen teller update nodig")
    else:
        print("Geen bestaande reactie, toevoegen nieuwe")
        new_reaction = Reactie(type=reaction, gebruiker_id=user_id, bron_id=bron_id)
        db.session.add(new_reaction)

        if reaction == 'like':
            bron.like += 1
        elif reaction == 'dislike':
            bron.dislike += 1

    try:
        db.session.commit()
        print("Commit succesvol")
    except Exception as e:
        print("Fout bij commit:", e)
        db.session.rollback()
        return jsonify({"error": "Database fout"}), 500

    return jsonify({
        "message": "Reactie opgeslagen",
        "likes": bron.like,
        "dislikes": bron.dislike
    }), 200

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
