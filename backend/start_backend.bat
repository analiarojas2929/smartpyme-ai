@echo off
cd /d "C:\Users\anali\Desktop\smartpyme-ai\backend"
c:\Users\anali\Desktop\smartpyme-ai\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --reload-dir app --host 0.0.0.0 --port 8000
