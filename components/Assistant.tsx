import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Loader2, Bot } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToAssistant } from '../services/geminiService';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Olá. Sou o Studio AI. Como posso ajudar a elevar o nível da sua próxima produção?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const responseText = await sendMessageToAssistant(history, userMessage.text);

      const botMessage: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="consultoria" className="py-24 bg-neutral-900 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-900/40 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-900/40 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        
        {/* Text Content */}
        <div className="lg:w-1/3 text-center lg:text-left opacity-0 animate-fade-in-up">
          <div className="inline-flex items-center justify-center lg:justify-start space-x-2 mb-6">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-indigo-400 font-medium tracking-widest text-sm uppercase">Sistema Online</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Seu Engenheiro <br/>
            <span className="text-indigo-500">Sob Demanda.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Tem dúvidas sobre o processo? Quer um orçamento personalizado ou discutir a direção artística do seu projeto?
            <br /><br />
            Converse com nossa IA especializada treinada para entender suas necessidades técnicas e criativas.
          </p>
        </div>

        {/* Chat Interface */}
        <div className="w-full lg:w-2/3 max-w-2xl opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[600px] hover:border-white/20 transition-colors duration-500">
            {/* Chat Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg animate-pulse-slow">
                  <Bot className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Studio Manager</h3>
                  <p className="text-xs text-indigo-300">Assistente Virtual Inteligente</p>
                </div>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                  <div 
                    className={`max-w-[80%] p-4 rounded-2xl text-sm md:text-base leading-relaxed shadow-md ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-br-none shadow-indigo-500/10' 
                        : 'bg-neutral-800 text-gray-200 rounded-bl-none border border-white/5'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="bg-neutral-800 p-4 rounded-2xl rounded-bl-none border border-white/5 flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                    <span className="text-gray-400 text-xs animate-pulse">Processando...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-neutral-900 border-t border-white/10">
              <div className="flex items-center space-x-2 bg-black rounded-full border border-white/10 p-2 focus-within:border-indigo-500/50 transition-colors shadow-inner">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Descreva seu projeto..."
                  className="flex-1 bg-transparent text-white placeholder-gray-500 px-4 py-2 focus:outline-none"
                  disabled={isLoading}
                />
                <button className="p-3 text-gray-400 hover:text-white transition-colors hidden sm:block hover:scale-110 transform">
                   <Mic className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-500/50 transform hover:scale-105 active:scale-95"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Assistant;