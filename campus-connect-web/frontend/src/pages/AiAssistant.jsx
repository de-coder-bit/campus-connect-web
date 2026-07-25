import React from "react";
import { Sparkles } from "lucide-react";
import { Card } from "../components/ui";
import AiChatPanel from "../components/AiChatPanel";

export default function AiAssistant() {
  return (
    <div className="flex flex-col h-[calc(100vh-160px)] max-w-[720px] mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center">
          <Sparkles size={16} className="text-brand" />
        </div>
        <h1 className="text-[16px] font-bold text-ink">AI Assistant</h1>
      </div>
      <Card className="flex-1 min-h-0 flex flex-col">
        <AiChatPanel />
      </Card>
    </div>
  );
}
