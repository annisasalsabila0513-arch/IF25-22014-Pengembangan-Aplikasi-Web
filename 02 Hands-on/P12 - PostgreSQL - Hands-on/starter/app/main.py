
import sys
from pathlib import Path

# Menambahkan folder app ke jalur pencarian Python
APP_DIR = Path(__file__).resolve().parent
sys.path.append(str(APP_DIR))

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import select

from database import get_db
from models import Matkul


app = FastAPI(title="API KRS dengan PostgreSQL")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class MatkulCreate(BaseModel):
    kode: str
    nama: str
    sks: int
    deskripsi: str | None = None


@app.get("/matkul")
def get_matkul(db: Session = Depends(get_db)):
    stmt = select(Matkul).order_by(Matkul.nama)
    hasil = db.scalars(stmt).all()

    return hasil


@app.post("/matkul", status_code=201)
def tambah_matkul(
    data: MatkulCreate,
    db: Session = Depends(get_db)
):
    matkul_lama = db.scalar(
        select(Matkul).where(Matkul.kode == data.kode)
    )

    if matkul_lama:
        raise HTTPException(
            status_code=409,
            detail="Kode mata kuliah sudah terdaftar"
        )

    matkul_baru = Matkul(
        kode=data.kode,
        nama=data.nama,
        sks=data.sks,
        deskripsi=data.deskripsi
    )

    db.add(matkul_baru)
    db.commit()
    db.refresh(matkul_baru)

    return matkul_baru
