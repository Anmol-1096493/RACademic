from backend.databases.db import db
from sqlalchemy.sql import func
from datetime import datetime

class Favoriet(db.Model):
    __tablename__ = 'favorieten'

    id = db.Column(db.Integer, primary_key=True)
