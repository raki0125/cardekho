"use client";

import { useState, useEffect, useRef } from 'react';

const SUGGESTIONS = [
  "I want a safe family SUV under 15 Lakhs.",
  "Daily commute car for tight city traffic, low running cost.",
  "Looking for a 7-seater for weekend family road trips.",
  "Need a premium automatic sedan for smooth highway drives."
];

export default function AISearch({ onRecommendationReceived, isChatOpen, setIsChatOpen }) {
  const isOpen = isChatOpen;
  const setIsOpen = setIsChatOpen;
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: "Hello! I am your CarDekho AI Consultant.\n\nConfused about which car to buy? Tell me about your budget, seating needs, lifestyle, or commute conditions, and I will recommend the perfect vehicle from our catalog!" }
  ]);

  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of chat when new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || query;
    if (!text.trim() || loading) return;

    // Clear input
    setQuery('');
    
    // Add user message to chat list
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setLoading(true);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userQuery: text })
      });

      const result = await response.json();
      
      if (result.success) {
        // Add AI reply to chat
        setMessages(prev => [
          ...prev, 
          { sender: 'ai', text: result.explanation }
        ]);
        
        // Pass recommendations back to page state to render in main catalog
        onRecommendationReceived(result);
      } else {
        setMessages(prev => [
          ...prev,
          { sender: 'ai', text: result.error || 'Failed to generate recommendations. Please try again.' }
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: 'Connection failed. Please ensure the local backend server is running.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  return (
    <>
      {/* Floating Chatbot Bubble Trigger */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          className="chat-bubble-trigger"
          title="Talk to AI Buyer Assistant"
          aria-label="Open AI Buyer Assistant Chat"
        >
          <span className="chat-bubble-badge"></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '26px', height: '26px' }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '18px', height: '18px', color: 'white' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="chat-header-title">
                <h3>AI Consultant</h3>
                <span className="chat-header-status">Online</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="chat-close-btn"
              title="Minimize Chat"
              aria-label="Minimize Chat"
            >
              &times;
            </button>
          </div>

          {/* Message List Area */}
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-msg ${msg.sender}`}>
                {msg.text.split('\n').map((line, idx) => (
                  <p key={idx} style={{ margin: 0, minHeight: line === '' ? '0.5rem' : 'auto' }}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
            
            {loading && (
              <div className="chat-msg ai" style={{ display: 'flex', alignItems: 'center', padding: '0.5rem 1rem' }}>
                <div className="chat-typing-indicator">
                  <span className="chat-typing-dot"></span>
                  <span className="chat-typing-dot"></span>
                  <span className="chat-typing-dot"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions list */}
          <div className="chat-suggestions-box">
            <span>Try asking:</span>
            <div className="chat-suggestions-list">
              {SUGGESTIONS.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSuggestionClick(s)}
                  disabled={loading}
                  className="chat-suggestion-item"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Area */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
            className="chat-input-area"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your car budget/needs..."
              disabled={loading}
              className="chat-input"
              aria-label="Type your message"
            />
            <button 
              type="submit" 
              className="chat-send-btn" 
              disabled={loading || !query.trim()}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
