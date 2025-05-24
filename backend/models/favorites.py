from backend.databases.db import db
from sqlalchemy.sql import func
from datetime import datetime

class Favoriet(db.Model):
    __tablename__ = 'favorieten'

    id = db.Column(db.Integer, primary_key=True)
    gebruiker_id = db.Column(db.Integer, db.ForeignKey('gebruikers.id'), nullable=False)
    bron_id = db.Column(db.Integer, db.ForeignKey('bronnen.id'), nullable=False)
    toegevoegd_op = db.Column(db.DateTime, default=datetime.utcnow)
    gebruiker = db.relationship('Gebruiker', backref='favorieten')
    bron = db.relationship('Bron', backref='favoriet_records')

class Reactie(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    gebruiker_id = db.Column(db.Integer, db.ForeignKey('gebruikers.id'), nullable=False)
    bron_id = db.Column(db.Integer, db.ForeignKey('bronnen.id'), nullable=False)
    type = db.Column(db.String(10))