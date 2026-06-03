import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { generateAIResponse } from '../utils/aiLogic';

const AIChatbot = () => {
  const location = useLocation();
  
  // Do not render the chatbot on admin panel routes
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm the AI-Solution virtual assistant. I can help you explore our digital employee experience tools and rapid prototyping software. How can I assist you today?", sender: 'ai' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = { id: Date.now(), text: inputValue.trim(), sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response logic
    const aiText = await generateAIResponse(userMessage.text);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { id: Date.now(), text: aiText, sender: 'ai' }]);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 mb-4 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-8rem)] rounded-2xl border border-white/10 bg-slate-950/90 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-indigo-900/50 to-violet-900/50 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/50">
                <Bot className="h-4 w-4 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-outfit">AI Assistant</h3>
                <div className="flex items-center space-x-1.5">
                  <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-[10px] text-slate-300 font-inter">Online</span>
                </div>
              </div>
            </div>
            <button 
              onClick={toggleChat}
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} items-end space-x-2`}
              >
                {msg.sender === 'ai' && (
                  <div className="h-6 w-6 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                    <Bot className="h-3 w-3 text-indigo-400" />
                  </div>
                )}
                <div 
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs font-inter leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-indigo-600 text-white rounded-br-sm shadow-md' 
                      : 'bg-white/10 text-slate-200 border border-white/5 rounded-bl-sm shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start items-end space-x-2">
                <div className="h-6 w-6 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                  <Bot className="h-3 w-3 text-indigo-400" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/10 border border-white/5 rounded-bl-sm flex space-x-1.5 items-center h-9">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-slate-950/80 border-t border-white/10">
            <form onSubmit={handleSendMessage} className="relative flex items-center">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask me anything..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-inter"
                autoComplete="off"
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="absolute right-2 p-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white rounded-lg transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={toggleChat}
        className={`h-14 w-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-110 ${
          isOpen 
            ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700' 
            : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-[0_0_25px_rgba(99,102,241,0.6)]'
        }`}
        aria-label="Toggle AI Chatbot"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
    </div>
  );
};

export default AIChatbot;
