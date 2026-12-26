import os
from dotenv import load_dotenv
import pymysql

load_dotenv()

try:
    pymysql.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "ai_career_guidance_portal"),
    )
    print("Connected Successfully")
except Exception as e:
    print("Error:", e)
