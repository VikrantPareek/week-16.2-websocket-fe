import { useEffect, useRef, useState } from "react";

function App() {
  let [soc, setSoc] = useState<WebSocket>();
  let [messages, setMessages] = useState<string[]>([]);
  let inpRef = useRef<HTMLInputElement>(null);

  function sendMessage() {
    let message = inpRef.current?.value;
    if (!message) {
      return;
    }
    soc?.send(message);
  }

  useEffect(() => {
    let ws = new WebSocket("ws://localhost:8080");
    setSoc(ws);
    ws.onmessage = (e) => {
      setMessages((m) => [...m, e.data]);
      console.log(e.data);
    };
  }, []);

  return (
    <div>
      <input ref={inpRef} type="text" placeholder="Message..." />
      <button onClick={sendMessage}>Send</button>
      <div>
        <h1>Messages</h1>
        {messages.map((e, ind) => (
          <p key={ind}>{e}</p>
        ))}
      </div>
    </div>
  );
}

export default App;
