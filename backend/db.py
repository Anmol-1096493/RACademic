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
    from sqlalchemy.exc import IntegrityError

    try:
        # Update likes/dislikes van bestaande bronnen
        bron3 = Bron.query.get(3)
        if bron3:
            bron3.like = 120
            bron3.dislike = 3

        bron4 = Bron.query.get(4)
        if bron4:
            bron4.like = 98
            bron4.dislike = 1

        # Voeg extra tags toe
        vue_tag = Tag(naam='vue')
        sql_tag = Tag(naam='sql')
        db.session.add_all([vue_tag, sql_tag])
        try:
            db.session.flush()  # Forceer insert om IDs op te halen
        except IntegrityError:
            db.session.rollback()
            vue_tag = Tag.query.filter_by(naam='vue').first()
            sql_tag = Tag.query.filter_by(naam='sql').first()

        # Voeg gebruikers toe
        gebruikers = [
            Gebruiker(email='testuser1@hr.nl', wachtwoord_hash='test123', displaynaam='Test User 1', is_admin=False),
            Gebruiker(email='testuser2@hr.nl', wachtwoord_hash='test123', displaynaam='Test User 2', is_admin=False),
            Gebruiker(email='adminextra@hr.nl', wachtwoord_hash='admin123', displaynaam='Extra Admin', is_admin=True)
        ]
        db.session.add_all(gebruikers)

        db.session.flush()  # Zorg dat gebruikers een ID krijgen

        # Voeg bronnen toe
        vue_bron = Bron(
            titel='Vue.js Inleiding',
            beschrijving='Leer Vue.js stap voor stap.',
            type='video',
            url='https://vuejs.org',
            afbeelding_url='',
            gebruiker_id=1,
            like=33,
            dislike=1
        )
        sql_bron = Bron(
            titel='SQL Expert Tips',
            beschrijving='Geavanceerde tips voor SQL queries.',
            type='boek',
            url='https://sql.com',
            afbeelding_url='',
            gebruiker_id=1,
            like=72,
            dislike=4
        )
        db.session.add_all([vue_bron, sql_bron])
        db.session.flush()  # IDs ophalen

        # Koppel tags aan bronnen
        vue_bron.tags.append(vue_tag)
        sql_bron.tags.append(sql_tag)

        # Voeg favorieten toe
        db.session.add(Favoriet(gebruiker_id=1, bron_id=vue_bron.id))
        db.session.add(Favoriet(gebruiker_id=2, bron_id=sql_bron.id))

        db.session.commit()
        print("✅ Testdata succesvol toegevoegd.")
    except Exception as e:
        db.session.rollback()
        print("❌ Fout tijdens toevoegen van testdata:", e)
