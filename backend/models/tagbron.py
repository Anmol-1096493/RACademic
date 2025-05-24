from backend.databases.db import db

bronnen_tags = db.Table(
    'bronnen_tags',
    db.Column('bron_id', db.Integer, db.ForeignKey('bronnen.id'), primary_key=True),
    db.Column('tag_id', db.Integer, db.ForeignKey('tags.id'),   primary_key=True)
)