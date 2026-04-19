import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHATS = [
  { id: 1, name: "Ali Ahmed", status: "Online", avatar: "AA", lastMsg: "Can you help with React Hooks?" },
  { id: 2, name: "Sara Khan", status: "Away", avatar: "SK", lastMsg: "The CSS grid is broken..." },
  { id: 3, name: "Hamza Noor", status: "Online", avatar: "HN", lastMsg: "Thanks for the tips!" },
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState(CHATS[0]);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi, can you help me with React hooks?", sender: "them" },
    { id: 2, text: "Yes, I can help. Share your code.", sender: "me" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { id: Date.now(), text: input, sender: "me" };
    setMessages([...messages, newMsg]);
    setInput("");

    // Simulate AI/Partner typing
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Analyzing your request... I'll check that now! 🚀", 
        sender: "them" 
      }]);
    }, 1500);
  };

  return (
    <section className="messaging-container container">
      <div className="messaging-layout glass">
        
        {/* Left Sidebar: Chat List */}
        <aside className="chat-sidebar">
          <div className="sidebar-header">
            <h3>Messages</h3>
            <span className="count-badge">{CHATS.length}</span>
          </div>
          <div className="chat-list">
            {CHATS.map((chat) => (
              <motion.div 
                key={chat.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveChat(chat)}
                className={`chat-item ${activeChat.id === chat.id ? "active" : ""}`}
              >
                <div className="avatar">{chat.avatar}</div>
                <div className="chat-info">
                  <p className="chat-name">{chat.name}</p>
                  <p className="chat-preview">{chat.lastMsg}</p>
                </div>
                {chat.status === "Online" && <div className="online-indicator" />}
              </motion.div>
            ))}
          </div>
        </aside>

        {/* Right Panel: Chat Window */}
        <main className="chat-window">
          <header className="chat-window-header">
            <div>
              <h4>{activeChat.name}</h4>
              <small className="status-text">{activeChat.status}</small>
            </div>
            <div className="header-actions">
              <button className="icon-btn">📞</button>
              <button className="icon-btn">⋮</button>
            </div>
          </header>

          <div className="message-feed">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`message-wrapper ${m.sender}`}
                >
                  <div className="message-bubble">{m.text}</div>
                </motion.div>
              ))}
              <div ref={scrollRef} />
            </AnimatePresence>
          </div>

          <form className="message-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Type a message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="send-btn">
              <span>Send</span>
              <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </form>
        </main>

      </div>
    </section>
  );
}
