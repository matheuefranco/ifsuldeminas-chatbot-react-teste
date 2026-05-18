import { Bot } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-[#00913f] text-white shadow-lg">
      <div className="max-w-5xl mx-auto px-8 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
            <div className="bg-white p-1 rounded">
                <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10" y="10" width="20" height="20" fill="#00913f" />
                  <rect x="40" y="10" width="20" height="20" fill="#00913f" />
                  <rect x="70" y="10" width="20" height="20" fill="#00913f" />
                  <rect x="10" y="40" width="20" height="20" fill="#00913f" />
                  <rect x="40" y="40" width="20" height="20" fill="#e4002b" />
                  <rect x="10" y="70" width="20" height="20" fill="#00913f" />
                </svg>
            </div>
            <div>
                <h1 className="text-lg font-bold uppercase tracking-wider leading-tight">IFSULDEMINAS</h1>
                <p className="text-xs opacity-90 tracking-wide">Assistente Virtual Institucional</p>
            </div>
        </div>
      </div>
    </header>
  );
}
