from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from gebruiker import Gebruiker, Base
from database import engine, get_db
from pydantic import BaseModel

app = FastAPI()
Base.metadata.create_all(bind=engine)

class GebruikerCreate(BaseModel):
    email: str
    wachtwoord_hash: str
    displaynaam: str
    is_admin: bool = False

@app.post("/gebruikers/")
async def create_gebruiker(data: GebruikerCreate, db: Session = Depends(get_db)):
    bestaande = db.query(Gebruiker).filter_by(email=data.email).first()
    if bestaande:
        raise HTTPException(status_code=400, detail="Gebruiker bestaat al")

    nieuwe = Gebruiker(**data.dict())
    db.add(nieuwe)
    db.commit()
    db.refresh(nieuwe)
    return {"message": "Gebruiker toegevoegd", "gebruiker_id": nieuwe.id}
