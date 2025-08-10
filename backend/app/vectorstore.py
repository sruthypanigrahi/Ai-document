# backend/app/vectorstore.py

from pinecone import Pinecone
from langchain_community.vectorstores import Pinecone as LangPinecone
from langchain_openai import OpenAIEmbeddings
from backend.app.config import OPENAI_API_KEY, PINECONE_API_KEY

# Create Pinecone client instance
pc = Pinecone(api_key=PINECONE_API_KEY)

# Create the embeddings
embedding = OpenAIEmbeddings(openai_api_key=OPENAI_API_KEY)

# Return vectorstore
def get_vector_store(index_name: str):
    return LangPinecone.from_existing_index(index_name, embedding, pinecone_api_key=PINECONE_API_KEY)
