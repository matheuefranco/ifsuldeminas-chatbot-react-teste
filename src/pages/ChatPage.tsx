import { useState, useRef, useEffect } from "react";
import { Header } from "../components/Header";
import { ChatMessage } from "../components/ChatMessage";
import { ChatInput } from "../components/ChatInput";
import { sendMessage } from "../services/chatService";

interface Message {
    id: number;
    sender: "user" | "bot";
    text: string;
}

export function ChatPage() {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, sender: "bot", text: "Olá! Como posso ajudar você hoje com informações sobre o IFSULDEMINAS?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (text: string) => {
        const newUserMessage: Message = { id: Date.now(), sender: "user", text };
        setMessages((prev) => [...prev, newUserMessage]);
        setIsLoading(true);

        try {
            const botResponse = await sendMessage(text);
            const newBotMessage: Message = { id: Date.now() + 1, sender: "bot", text: botResponse.mensagem };
            setMessages((prev) => [...prev, newBotMessage]);
        } catch (error) {
            console.error("Error:", error);
            setMessages((prev) => [...prev, { id: Date.now() + 1, sender: "bot", text: "Desculpe, ocorreu um erro ao buscar a resposta." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-screen bg-[#fdfdfd] relative">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: "radial-gradient(#00913f 1px, transparent 1px)", backgroundSize: "24px 24px"}}></div>
            <Header />
            <div className="flex-1 overflow-y-auto p-12 space-y-8 z-0" ref={scrollRef}>
                <div className="max-w-4xl mx-auto space-y-8">
                    {messages.map((m) => (
                        <div key={m.id}>
                            <ChatMessage message={m} />
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-[#00913f]/10 flex-shrink-0 flex items-center justify-center">
                                <div className="w-2 h-2 bg-[#00913f] rounded-full animate-bounce" style={{animationDelay: "0s"}}></div>
                                <div className="w-2 h-2 bg-[#00913f] rounded-full mx-1 animate-bounce" style={{animationDelay: "0.2s"}}></div>
                                <div className="w-2 h-2 bg-[#00913f] rounded-full animate-bounce" style={{animationDelay: "0.4s"}}></div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <ChatInput onSend={handleSend} isLoading={isLoading} />
        </div>
    );
}
