# backend/app/ingestion.py

from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Pinecone as LangPinecone
from langchain_openai import OpenAIEmbeddings
from backend.app.config import OPENAI_API_KEY, PINECONE_API_KEY, PINECONE_ENV
from pinecone import Pinecone, ServerlessSpec
import tempfile

# Init Pinecone client
pc = Pinecone(api_key=PINECONE_API_KEY)

# LangChain embedding model
embedding = OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY)

def ingest_document(file):
    # Save the uploaded file to a temporary path
    with tempfile.NamedTemporaryFile(delete=False) as temp:
        temp.write(file.file.read())
        temp_path = temp.name

    # Load PDF and split into chunks
    loader = PyPDFLoader(temp_path)
    docs = loader.load()

    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
    chunks = splitter.split_documents(docs)

    # Use PDF filename as namespace/index name
    index_name = file.filename.replace(".pdf", "").replace(" ", "_").lower()

    # Create Pinecone index if it doesn't exist
    if index_name not in pc.list_indexes().names():
        pc.create_index(
            name=index_name,
            dimension=1536,  # for OpenAI embeddings
            metric="cosine",
            spec=ServerlessSpec(cloud="aws", region="us-west-2")  # ✅ adjust region if needed
        )

    # Store documents in Pinecone
    LangPinecone.from_documents(chunks, embedding, index_name=index_name, pinecone_api_key=PINECONE_API_KEY)

    return {"message": "Document ingested", "namespace": index_name}
