from backend.databases.db import db
from sqlalchemy.sql import func

class BlockedEmail(db.Model):
    __tablename__ = 'geblokkeerde_emails'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(255), nullable=False)
    reden = db.Column(db.String(255), nullable=False)
    geblokkeerd_op = db.Column(db.DateTime(timezone=True), server_default=func.now())
