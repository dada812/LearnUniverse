
import React, { useState, useEffect, useRef } from 'react';
import { type ChatMessage } from '../types';
import { streamChat } from '../services/geminiService';
import Icon from './Icon';

interface AiTutorProps {
  initialPrompt?: string;
}

const AiTutor: React.FC<AiTutorProps> = ({ initialPrompt }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialPrompt) {
      setInput(initialPrompt);
    }
  }, [initialPrompt]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await streamChat(newMessages, input);
      let modelResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
            const newArr = [...prev];
            newArr[newArr.length - 1] = { role: 'model', text: modelResponse };
            return newArr;
        });
      }
    } catch (error) {
      console.error("Error streaming chat:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, something went wrong. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-12rem)] bg-white dark:bg-slate-800 rounded-lg shadow-xl border dark:border-slate-700">
      <div className="p-4 border-b dark:border-slate-700">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">AI Tutor</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Ask me anything about your studies!</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-lg p-3 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'}`}>
              <p className="whitespace-pre-wrap">{msg.text || '...'}</p>
            </div>
          </div>
        ))}
         {isLoading && messages[messages.length-1]?.role === 'user' && (
          <div className="flex justify-start">
             <div className="max-w-lg p-3 rounded-2xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse [animation-delay:0.1s]"></div>
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                </div>
             </div>
          </div>
         )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="p-4 border-t dark:border-slate-700 flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="flex-1 p-2 border bg-slate-50 dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:text-white"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="bg-indigo-600 text-white p-2 rounded-lg disabled:bg-indigo-300 dark:disabled:bg-slate-600 hover:bg-indigo-700 transition-colors"
        >
          <Icon name="send" className="w-6 h-6"/>
        </button>
      </form>
    </div>
  );
};

export default AiTutor;