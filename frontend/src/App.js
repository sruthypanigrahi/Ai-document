// frontend/src/App.js
import React, { useState } from "react";
import FileUpload from "./components/UploadForm";
import ChatBox from "./components/ChatBox";

function App() {
  const [fileUploaded, setFileUploaded] = useState(false);
  const [namespace, setNamespace] = useState("");

  return (
    <div className="app">
      <h1>AI PDF Chatbot</h1>
      {!fileUploaded ? (
        <FileUpload
          onUploadSuccess={(ns) => {
            setNamespace(ns); // store namespace from upload
            setFileUploaded(true);
          }}
        />
      ) : (
        <ChatBox namespace={namespace} />
      )}
    </div>
  );
}

export default App;
