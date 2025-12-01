import React, { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';

interface InputAreaProps {
  onSendMessage: (text: string) => void;
  disabled: boolean;
  placeholder?: string;
}

export const InputArea: React.FC<InputAreaProps> = ({ 
  onSendMessage, 
  disabled, 
  placeholder = "Digite sua mensagem..." 
}) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSendMessage(text.trim());
      setText('');
      // Reset height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [text]);

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 px-4 py-3 z-50">
      <div className="max-w-3xl mx-auto flex items-end gap-2">
        <div className="relative flex-1 bg-gray-100 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-ifood focus-within:bg-white transition-all">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            className="w-full bg-transparent border-none focus:ring-0 resize-none outline-none max-h-[120px] text-gray-700 placeholder-gray-400 leading-relaxed overflow-y-auto"
            rows={1}
            style={{ minHeight: '24px' }}
          />
        </div>
        
        <button
          onClick={handleSend}
          disabled={!text.trim() || disabled}
          className={`p-3 rounded-full flex-shrink-0 transition-all duration-200 ${
            text.trim() && !disabled
              ? 'bg-ifood text-white shadow-lg shadow-red-200 hover:bg-ifood-dark transform hover:scale-105' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {disabled ? <Sparkles className="animate-spin" size={20} /> : <Send size={20} />}
        </button>
      </div>
    </div>
  );
};