from backend.databases.db import db
from datetime import datetime

class Bron(db.Model):
    __tablename__ = 'bronnen'  # PostgreSQL

    id = db.Column(db.Integer, primary_key=True)
    gebruiker_displaynaam = db.Column(db.String(120), nullable=False)
    titel = db.Column(db.String(200), nullable=False)
    omschrijving = db.Column(db.Text)
    tags = db.Column(db.Text)  # Comma-separated tags
    likes = db.Column(db.Integer, default=0)
    dislikes = db.Column(db.Integer, default=0)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
