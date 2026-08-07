"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const AssistantPanel = dynamic(() =>
  import("@/components/assistant/assistant-panel").then((m) => m.AssistantPanel)
, { ssr: false });

export function AssistantWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onOpenAssistant() {
      setOpen(true);
    }
    window.addEventListener("open-assistant", onOpenAssistant);
    return () => window.removeEventListener("open-assistant", onOpenAssistant);
  }, []);

  if (open) {
    return <AssistantPanel onClose={() => setOpen(false)} />;
  }

  return (
    <Button
      size="icon"
      aria-label="Open assistant"
      onClick={() => setOpen(true)}
      className="fixed right-4 bottom-20 z-50 h-12 w-12 rounded-full shadow-lg sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="h-5 w-5" />
    </Button>
  );
}
