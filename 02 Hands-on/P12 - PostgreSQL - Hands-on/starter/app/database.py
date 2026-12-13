import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session

env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(env_path)

engine = create_engine(os.environ["DATABASE_URL"])

class Base(DeclarativeBase):
    pass

def get_db():
    with Session(engine) as db:
        yield db