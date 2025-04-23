from flask import Flask, request, jsonify
from backend.databases.db import init_db, db
from models.gebruiker import Gebruiker
import os
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash

load_dotenv()

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
init_db(app)

@app.route('/register', methods=['POST'])
def create_user():
    data = request.get_json()
    new_user = Gebruiker(
        email=data.get('email'),
        wachtwoord_hash=generate_password_hash('wachtwoord_hash'),
        displaynaam=data.get('displaynaam'),
        is_admin=data.get('is_admin', False)
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({
        "message": "Gebruiker toegevoegd"
    }), 201

if __name__ == '__main__':
    app.run(debug=True)
