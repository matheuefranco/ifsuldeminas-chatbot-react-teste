import { Bot, User } from "lucide-react";
import { motion } from "motion/react";

export function ChatMessage({ message }: { message: { sender: "user" | "bot"; text: string; } }) {
  const isBot = message.sender === "bot";
  
  return (
    <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex gap-3 max-w-2xl ${isBot ? "" : "flex-row-reverse"}`}
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-md ${isBot ? "bg-[#00913f]" : "bg-slate-800"}`}>
        {isBot ? <Bot className="text-white" size={22} /> : <User className="text-white" size={20} />}
      </div>
      <div className={`p-5 rounded-2xl shadow-sm border border-slate-200 ${isBot ? "bg-white rounded-tl-none text-slate-700" : "bg-slate-800 rounded-tr-none text-white font-light italic"}`}>
        <p className="text-base leading-relaxed">{message.text}</p>
      </div>
    </motion.div>
  );
}
