// frontend/src/components/ChatBox.js
import React, { useState } from "react";
import axios from "axios";

function ChatBox({ namespace }) {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const handleChat = async () => {
    try {
      const res = await axios.post(
        "http://192.168.0.125:8000/chat/",
        new URLSearchParams({
          query: query,
          namespace: namespace // use from props
        }),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" }
        }
      );
      setResponse(res.data.response);
    } catch (err) {
      setResponse("Error querying the document.");
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Ask a Question</h2>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleChat}>Send</button>
      <p><strong>Response:</strong> {response}</p>
    </div>
  );
}

export default ChatBox;
