from sqlmodel import create_engine, Session
from .models import SQLModel

engine = create_engine("sqlite:///app.db", echo=True)
SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session