from backend.databases.db import db
from sqlalchemy.sql import func

DEFAULT_RATING = 0

bronnen_tags = db.Table(
    'bronnen_tags',
    db.Column('bron_id', db.Integer, db.ForeignKey('bronnen.id'), primary_key=True),
    db.Column('tag_id',  db.Integer, db.ForeignKey('tags.id'),   primary_key=True)
)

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
    tags = db.relationship('Tag', secondary=bronnen_tags, backref=db.backref('bronnen', lazy='dynamic'))

class Tag(db.Model):
    __tablename__ = 'tags'
    id    = db.Column(db.Integer, primary_key=True)
    naam  = db.Column(db.String(50), unique=True, nullable=False)