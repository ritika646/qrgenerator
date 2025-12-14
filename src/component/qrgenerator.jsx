import React, { useState } from "react";
import "./qrgenerator.css";

export default function QrGenerator() {
  const [text, setText] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const generateQR = () => {
    if (text.trim() === "") {
      alert("Please enter text or URL!");
      return;
    }

    setQrUrl(
      `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${text}`
    );
  };

  const downloadQR = () => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = qrUrl;

    img.onload = function () {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      const link = document.createElement("a");
      link.download = "qr-code.png";
      link.href = canvas.toDataURL();
      link.click();
    };
  };

  return (
    <div className="container">
      <h2>QR Code Generator</h2>

      <input
        type="text"
        placeholder="Enter text or URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={generateQR}>Generate</button>

      <div className="qr-box">
        {qrUrl && <img src={qrUrl} alt="QR Code" />}
      </div>

      {qrUrl && (
        <button id="downloadBtn" onClick={downloadQR}>
          Download QR
        </button>
      )}
    </div>
  );
}
