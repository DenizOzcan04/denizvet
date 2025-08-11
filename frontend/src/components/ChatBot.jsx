import React, { useState } from 'react';

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const response = await fetch('https://denizvet-backend.onrender.com/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      const botMessage = { sender: 'bot', text: data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
    }
  };

  return (
    <div>
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000,
        }}
      >
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: '#007bff',
              color: 'white',
              fontSize: '24px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            🤖
          </button>
        )}

        {isOpen && (
          <div
            style={{
              width: '300px',
              height: '400px',
              backgroundColor: 'white',
              borderRadius: '10px',
              boxShadow: '0px 4px 12px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              padding: '10px',
            }}
          >
            <div
              style={{
                flexGrow: 1,
                overflowY: 'auto',
                marginBottom: '10px',
              }}
            >
              {messages.map((msg, index) => (
                <div
                  key={index}
                  style={{
                    textAlign: msg.sender === 'user' ? 'right' : 'left',
                    marginBottom: '5px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '8px 12px',
                      borderRadius: '15px',
                      backgroundColor:
                        msg.sender === 'user' ? '#dcf8c6' : '#f1f0f0',
                        color: '#000',
                      maxWidth: '80%',
                    }}
                  >
                    {msg.text}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex' }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  flexGrow: 1,
                  padding: '8px',
                  borderRadius: '5px',
                  border: '1px solid #ccc',
                  marginRight: '5px',
                }}
                placeholder="Mesajınızı yazın..."
              />
              <button
                onClick={handleSend}
                style={{
                  padding: '8px 12px',
                  borderRadius: '5px',
                  border: 'none',
                  backgroundColor: '#007bff',
                  color: 'white',
                  cursor: 'pointer',
                }}
              >
                Gönder
              </button>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                marginTop: '5px',
                backgroundColor: 'transparent',
                border: 'none',
                color: '#007bff',
                cursor: 'pointer',
              }}
            >
              Kapat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatBot;
