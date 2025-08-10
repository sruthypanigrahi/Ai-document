from langchain.chains import ConversationalRetrievalChain
from langchain_community.chat_models import ChatOpenAI
from backend.app.vectorstore import get_vector_store
from backend.app.config import OPENAI_API_KEY

def get_chat_response(query: str, namespace: str):
    vectorstore = get_vector_store(index_name=namespace)
    qa_chain = ConversationalRetrievalChain.from_llm(
        llm=ChatOpenAI(openai_api_key=OPENAI_API_KEY),
        retriever=vectorstore.as_retriever()
    )
    result = qa_chain({"question": query, "chat_history": []})
    return {"response": result["answer"]}
