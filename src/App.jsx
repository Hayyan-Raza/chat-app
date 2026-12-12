import { useEffect, useState } from "react";
import "./App.css";
import { Route, BrowserRouter, Routes} from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import SignIn from "./Pages/SignIn";
import Dashboard from "./Pages/Dashboard";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {


  // BLAH BLAH Calling API And Stuff


  // const [name, setName] = useState("Hayyan");
  // const [text, setText] = useState("");
  // const [messages, setMessages] = useState([]);

  // // Fetch messages from MongoDB when the app loads (and poll every 3 seconds)
  // useEffect(() => {
  //   const fetchMessages = () => {
  //     fetch(`${API_URL}/api/messages`)
  //       .then((res) => res.json())
  //       .then((data) => setMessages(data))
  //       .catch((err) => console.error("Error fetching messages:", err));
  //   };

  //   fetchMessages();
  //   const interval = setInterval(fetchMessages, 3000);
  //   return () => clearInterval(interval);
  // }, []);

  // async function sendMessage(e) {
  //   e.preventDefault();
  //   if (!text.trim()) return;

  //   const newMessage = {
  //     sender: name || "User",
  //     text: text.trim(),
  //     time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  //   };

  //   setText("");

  //   try {
  //     const res = await fetch(`${API_URL}/api/messages`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(newMessage),
  //     });
  //     const savedMessage = await res.json();
  //     setMessages((prev) => [...prev, savedMessage]);
  //   } catch (err) {
  //     console.error("Error sending message:", err);
  //   }
  // }

  return (
    // <div className="chat-wrapper">
    //   <div className="chat-header">
    //     <h2 className="chat-title">Simple React Chat</h2>
    //   </div>

    //   <div className="toolbar">
    //     <input
    //       className="sender-input"
    //       value={name}
    //       onChange={(e) => setName(e.target.value)}
    //       placeholder="Apna naam"
    //     />
    //   </div>

    //   <div className="messages-area">
    //     {messages.map((msg) => {
    //       const isMe = msg.sender === name;
    //       return (
    //         <div key={msg._id} className={`message-row ${isMe ? "self" : "other"}`}>
    //           <div className="message-meta">
    //             {msg.sender} • {msg.time}
    //           </div>
    //           <div className="bubble">{msg.text}</div>
    //         </div>
    //       );
    //     })}
    //   </div>

    //   <form className="chat-form" onSubmit={sendMessage}>
    //     <input
    //       className="message-input"
    //       value={text}
    //       onChange={(e) => setText(e.target.value)}
    //       placeholder="Message likho..."
    //     />
    //     <button className="send-btn" type="submit">
    //       Send
    //     </button>
    //   </form>
    // </div>

    <>
    {/*  Defining Routes for app  */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    
    </>
  );
}
