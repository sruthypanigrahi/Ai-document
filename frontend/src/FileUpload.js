import React, { useState } from "react";
import axios from "axios";

function FileUpload({ onUploadSuccess }) {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://192.168.0.125:8000/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("File uploaded successfully!");
      onUploadSuccess();
    } catch (error) {
      alert("Upload failed!");
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default FileUpload;

// frontend/src/components/FileUpload.js
// import React, { useState } from "react";
// import axios from "axios";
// // import FileUpload from "./components/FileUpload";

// function FileUpload({ onUploadSuccess }) {
//   const [file, setFile] = useState(null);

//   const handleUpload = async () => {
//     if (!file) return alert("Please select a file first.");
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await axios.post("http://127.0.0.1:8000/upload/", formData, {
//         headers: { "Content-Type": "multipart/form-data" }
//       });
//       onUploadSuccess(res.data.namespace); // send namespace to App.js
//     } catch (err) {
//       alert("Upload failed!");
//       console.error(err);
//     }
//   };

//   return (
//     <div>
//       <input type="file" onChange={(e) => setFile(e.target.files[0])} />
//       <button onClick={handleUpload}>Upload</button>
//     </div>
//   );
// }

// export default FileUpload;
