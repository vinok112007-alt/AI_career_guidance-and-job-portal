from sqlalchemy import Column, Integer, String, DateTime
from app.database import Base
from datetime import datetime


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    fullname = Column(String(100))

    email = Column(String(100), unique=True)

    password = Column(String(255))

    role = Column(String(30))

    created_at = Column(DateTime, default=datetime.utcnow)