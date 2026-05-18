import { SendHorizontal } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="p-10 z-10 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto flex gap-2 relative group">
        <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escreva sua dúvida aqui..." 
            className="flex-1 bg-slate-50 border-2 border-slate-200 focus:border-[#00913f] rounded-2xl px-6 py-4 focus:outline-none transition-all"
            disabled={isLoading}
        />
        <button 
            onClick={handleSend}
            disabled={isLoading || !text.trim()}
            className="bg-[#00913f] hover:bg-[#007a35] disabled:bg-slate-300 text-white rounded-2xl p-4 transition-transform active:scale-95 shadow-lg"
        >
            <SendHorizontal size={24} />
        </button>
      </div>
    </div>
  );
}
