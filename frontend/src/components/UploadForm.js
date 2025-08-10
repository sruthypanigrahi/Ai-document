// // src/components/UploadForm.js
// import React, { useState } from 'react';
// import axios from 'axios';

// function UploadForm({ setNamespace }) {
//   const [file, setFile] = useState(null);
//   const [status, setStatus] = useState("");

//   const handleUpload = async () => {
//     const formData = new FormData();
//     formData.append("file", file);
//     try {
//   const res = await axios.post("http://192.168.0.125:8000/upload/", formData, {
//   headers: { "Content-Type": "multipart/form-data" }
// });
//   setStatus("Uploaded successfully.");
//   setNamespace(res.data.namespace);
// } catch (err) {
//   setStatus("Upload failed.");
//   console.error(err);
// }
//   };

//   return (
//     <div>
//       <h2>Upload PDF</h2>
//       <input type="file" onChange={e => setFile(e.target.files[0])} />
//       <button onClick={handleUpload}>Upload</button>
//       <p>{status}</p>
//     </div>
//   );
// }

// export default UploadForm;
const handleUpload = async () => {
  if (!file) {
    setStatus("Please select a file first.");
    return;
  }
  const formData = new FormData();
  formData.append("file", file);
  try {
    const res = await axios.post(
      "http://192.168.0.125:8000/upload/",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    if (res.status === 200 && res.data.namespace) {
      setStatus(`Uploaded successfully as namespace: ${res.data.namespace}`);
      setNamespace(res.data.namespace);
    } else {
      setStatus("Uploaded, but unexpected response from server.");
      console.log("Response:", res.data);
    }
  } catch (err) {
    console.error("Upload error:", err);
    setStatus("Upload failed due to network or server error.");
  }
};
