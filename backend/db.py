from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

def init_db(app):
    db.init_app(app)
    with app.app_context():
        db.create_all()

def add_testdata():
    from bron import Bron
    from tag import Tag
    from gebruiker import Gebruiker
    from favorites import Favoriet
    from password_hashing import hash_password
    from sqlalchemy.exc import IntegrityError

    try:
        # Voeg tags toe
        tags = [Tag(naam=n) for n in ['vue', 'sql', 'react', 'python', 'html', 'css']]
        db.session.add_all(tags)
        try:
            db.session.flush()
        except IntegrityError:
            db.session.rollback()
            tags = [Tag.query.filter_by(naam=n).first() for n in ['vue', 'sql', 'react', 'python', 'html', 'css']]

        vue_tag, sql_tag, react_tag, python_tag, html_tag, css_tag = tags

        # Voeg gebruikers toe
        gebruikers = [
            Gebruiker(email='testuser1@hr.nl', wachtwoord_hash=hash_password('test123'), displaynaam='Test User 1', is_admin=False),
            Gebruiker(email='testuser2@hr.nl', wachtwoord_hash=hash_password('test123'), displaynaam='Test User 2', is_admin=False),
            Gebruiker(email='adminextra@hr.nl', wachtwoord_hash=hash_password('admin123'), displaynaam='Extra Admin', is_admin=True),
            Gebruiker(email='dev@hr.nl', wachtwoord_hash=hash_password('dev123'), displaynaam='Dev Tester', is_admin=False),
            Gebruiker(email='student@hr.nl', wachtwoord_hash=hash_password('student'), displaynaam='Student User', is_admin=False),
            Gebruiker(email='docent@hr.nl', wachtwoord_hash=hash_password('docent'), displaynaam='Docent Tester', is_admin=True)
        ]
        db.session.add_all(gebruikers)
        db.session.flush()
        print("🔐 Hashed wachtwoorden:")
        for g in gebruikers:
            print(g.email, g.wachtwoord_hash)

        # Voeg bronnen toe
        bronnen = [
            Bron(titel='Vue.js Inleiding', beschrijving='Leer Vue.js stap voor stap.', type='video', url='https://vuejs.org', afbeelding_url='', gebruiker_id=1, like=33, dislike=1),
            Bron(titel='SQL Expert Tips', beschrijving='Geavanceerde tips voor SQL queries.', type='boek', url='https://sql.com', afbeelding_url='', gebruiker_id=1, like=72, dislike=4),
            Bron(titel='React Fundamentals', beschrijving='Introductie tot React componenten en props.', type='artikel', url='https://reactjs.org', afbeelding_url='', gebruiker_id=2, like=50, dislike=2),
            Bron(titel='Python voor Beginners', beschrijving='Leer Python basics met oefeningen.', type='video', url='https://python.org', afbeelding_url='', gebruiker_id=4, like=88, dislike=0),
            Bron(titel='HTML & CSS Basis', beschrijving='Snelle start in webdesign.', type='boek', url='https://html-css.com', afbeelding_url='', gebruiker_id=5, like=64, dislike=3),
            Bron(titel='SQL Joins uitgelegd', beschrijving='Begrijp INNER, LEFT en RIGHT joins.', type='artikel', url='https://sqljoins.com', afbeelding_url='', gebruiker_id=2, like=47, dislike=1),
        ]
        db.session.add_all(bronnen)
        db.session.flush()

        # Koppel tags aan bronnen
        bronnen[0].tags.append(vue_tag)
        bronnen[1].tags.append(sql_tag)
        bronnen[2].tags.append(react_tag)
        bronnen[3].tags.append(python_tag)
        bronnen[4].tags.extend([html_tag, css_tag])
        bronnen[5].tags.append(sql_tag)

        # Voeg favorieten toe
        db.session.add_all([
            Favoriet(gebruiker_id=1, bron_id=bronnen[0].id),
            Favoriet(gebruiker_id=2, bron_id=bronnen[1].id),
            Favoriet(gebruiker_id=4, bron_id=bronnen[3].id),
            Favoriet(gebruiker_id=5, bron_id=bronnen[4].id),
            Favoriet(gebruiker_id=2, bron_id=bronnen[5].id),
        ])

        db.session.commit()
        print("✅ Uitgebreide testdata succesvol toegevoegd.")
    except Exception as e:
        db.session.rollback()
        print("❌ Fout tijdens toevoegen van testdata:", e)
