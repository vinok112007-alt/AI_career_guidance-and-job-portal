import pymysql

try:
    pymysql.connect(
        host="localhost",
        user="root",
        password="Root@123",
        database="ai_career_guidance_portal"
    )
    print("✅ Connected Successfully")
except Exception as e:
    print("❌ Error:", e)