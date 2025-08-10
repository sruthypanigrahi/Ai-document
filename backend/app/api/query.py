# backend/app/api/query.py

from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def get_query():
    return {"query": "Query endpoint works!"}
