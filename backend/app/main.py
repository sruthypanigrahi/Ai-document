from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from backend.app.chat import get_chat_response
from backend.app.ingestion import ingest_document
from backend.app.api import pdf, query, upload 
from backend.app.query_engine import query_document
app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # change to ["http://localhost:3000"] in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )
app.add_middleware(
    CORSMiddleware,
    # allow_origins=[
    #     "http://localhost:8000",
    #     "http://192.168.0.125:8000"
    # ],
    allow_origins=["*"],  # change to ["http://localhost:3000"] in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(pdf.router, prefix="/pdf")
app.include_router(query.router, prefix="/query")
app.include_router(upload.router)  # <-- add this

@app.post("/upload/")
async def upload(file: UploadFile = File(...)):
    return ingest_document(file)

# @app.post("/chat/")
# async def chat(query: str = Form(...), namespace: str = Form(...)):
    return get_chat_response(query, namespace)
@app.post("/chat/")
def chat(query: str = Form(...), namespace: str = Form(...)):
    response = query_document(query, namespace)
    return {"response": response}
# from fastapi import FastAPI
# from backend.app.api import pdf, query

# app = FastAPI()

# app.include_router(pdf.router, prefix="/pdf", tags=["PDF"])
# app.include_router(query.router, prefix="/query", tags=["Query"])

# @app.get("/")
# def root():
#     return {"message": "Backend is running!"}
