import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingChatButtonProps {
  onClick: () => void;
  hasUnread?: boolean;
}

export function FloatingChatButton({ onClick, hasUnread }: FloatingChatButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50"
    >
      <MessageCircle className="w-6 h-6" />
      {hasUnread && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center text-xs text-destructive-foreground">
          !
        </span>
      )}
    </Button>
  );
}
