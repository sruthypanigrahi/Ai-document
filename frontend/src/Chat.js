import React, { useState } from "react";
import axios from "axios";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const askQuestion = async () => {
    if (!question) return;
    const userMessage = { sender: "You", text: question };

    try {
      const res = await axios.post("http://192.168.0.125:8000/query/", {
        query: question,
      });
      const botMessage = { sender: "Bot", text: res.data.response };

      setMessages([...messages, userMessage, botMessage]);
      setQuestion("");
    } catch (error) {
      alert("Error asking question!");
    }
  };

  return (
    <div>
      <div className="chat-box">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender}>
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question..."
      />
      <button onClick={askQuestion}>Send</button>
    </div>
  );
}

export default Chat;
