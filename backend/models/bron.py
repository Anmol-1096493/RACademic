from backend.databases.db import db
from sqlalchemy.sql import func
from backend.models.tagbron import bronnen_tags

DEFAULT_RATING = 0

class Bron(db.Model):
    __tablename__ = 'bronnen'

    id = db.Column(db.Integer, primary_key=True)
    titel = db.Column(db.String(200), nullable=False)
    beschrijving = db.Column(db.Text)
    type = db.Column(db.Text)
    url = db.Column(db.Text, nullable=True)
    afbeelding_url = db.Column(db.Text)
    gebruiker_id = db.Column(db.Integer, db.ForeignKey('gebruikers.id'))
    gebruiker = db.relationship('Gebruiker', backref=db.backref('bronnen', lazy=True))
    aangemaakt_op = db.Column(db.DateTime(timezone=True), server_default=func.now())
    like = db.Column(db.Integer, default=DEFAULT_RATING)
    dislike = db.Column(db.Integer, default=DEFAULT_RATING)
    isbn = db.Column(db.String(13))

    # relaties
    tags = db.relationship('Tag', secondary=bronnen_tags, backref=db.backref('bronnen', lazy='dynamic'))
    gebruiker = db.relationship('Gebruiker', backref='bronnen')
