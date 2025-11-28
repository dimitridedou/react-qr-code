import { useState } from "react";
import { QRCode } from "react-qr-code";
import "./App.css";

function App() {
  const [text, setText] = useState("https://www.google.com");

  return (
    <div className="container">
      <h1>QR Code Generator</h1>

      <input
        type="text"
        placeholder="Βάλε link ή κείμενο..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="qr-box">
        <QRCode value={text} size={220} />
      </div>
    </div>
  );
}

export default App;
