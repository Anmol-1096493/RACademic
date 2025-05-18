from backend.databases.db import db
from sqlalchemy.sql import func
from datetime import datetime

class Favoriet(db.Model):
    __tablename__ = 'favorieten'
