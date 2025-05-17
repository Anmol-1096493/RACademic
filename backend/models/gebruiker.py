from backend.databases.db import db
from sqlalchemy.sql import func

class Gebruiker(db.Model):
    __tablename__ = 'gebruikers'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), nullable=False, unique=True)
    wachtwoord_hash = db.Column(db.Text, nullable=False)
    displaynaam = db.Column(db.String(100))
    is_admin = db.Column(db.Boolean, default=False)
    status = db.Column(db.Integer, default=0)
    aangemaakt_op = db.Column(db.DateTime(timezone=True), server_default=func.now())