import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Brain, Send, ArrowLeft, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const ChatPage = () => {
  const STORAGE_KEY = "chat_history";
  
  const loadMessagesFromStorage = (): Message[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
      }
    } catch (error) {
      console.error("Error loading chat history:", error);
    }
    return [
      {
        id: "1",
        role: "assistant",
        content: "Привет! Я твой ИИ-ассистент. Я здесь, чтобы поддержать тебя. Расскажи, что тебя беспокоит? 💙",
        timestamp: new Date(),
      },
    ];
  };

  const [messages, setMessages] = useState<Message[]>(loadMessagesFromStorage());
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
    }
  }, [navigate]);

  const getAIResponse = (userMessage: string): string => {
    const lowercaseMessage = userMessage.toLowerCase();

    // Crisis keywords detection
    const crisisKeywords = ["не хочу жить", "суицид", "покончить с собой", "умереть", "самоубийство"];
    if (crisisKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
      toast({
        title: "⚠️ Обнаружена критическая ситуация",
        description: "Психолог уведомлен. Пожалуйста, позвоните 150",
        variant: "destructive",
      });
      return "⚠️ Мне очень важно то, что ты поделился этим. Твоя жизнь имеет огромную ценность.\n\n📞 **Немедленно обратись за помощью:**\n• Кризисная линия: **150** (круглосуточно, бесплатно)\n• Школьный психолог уведомлен\n\nТы не один. Есть люди, которые хотят помочь тебе прямо сейчас. ❤️";
    }

    // Exam stress
    if (lowercaseMessage.includes("экзамен") || lowercaseMessage.includes("ент") || lowercaseMessage.includes("стресс")) {
      return "Понимаю, экзаменационный стресс - это тяжело. Вот что может помочь:\n\n🧘 **Техника дыхания 4-7-8:**\n• Вдох на 4 счета\n• Задержка на 7 счетов\n• Выдох на 8 счетов\n\n📅 **Метод Помодоро:**\n• 25 минут концентрации\n• 5 минут перерыва\n\n💤 **Сон:** 7-8 часов перед экзаменом критически важны!\n\nХочешь, я проведу тебя через упражнение на расслабление?";
    }

    // Social comparison
    if (lowercaseMessage.includes("успешнее") || lowercaseMessage.includes("лучше меня") || lowercaseMessage.includes("сравниваю")) {
      return "Это чувство знакомо многим. Важно помнить:\n\n• 📱 Соцсети показывают только лучшие 1% жизни людей\n• ⏰ У каждого свой темп - нет универсального расписания успеха\n• 💎 Твоя ценность не определяется сравнением с другими\n\nДавай поговорим о твоих сильных сторонах. В чем ты хорош?";
    }

    // Anxiety
    if (lowercaseMessage.includes("тревога") || lowercaseMessage.includes("беспокойство") || lowercaseMessage.includes("волнуюсь")) {
      return "Тревога - это естественная реакция, но с ней можно работать:\n\n🎯 **Техника \"5-4-3-2-1\":**\n• 5 вещей, которые ты видишь\n• 4 вещи, которые ты слышишь\n• 3 вещи, которые ты чувствуешь\n• 2 запаха\n• 1 вкус\n\nЭто помогает вернуться в настоящий момент. Попробуем вместе?";
    }

    // Social media
    if (lowercaseMessage.includes("соцсет") || lowercaseMessage.includes("инстаграм") || lowercaseMessage.includes("тикток")) {
      return "Соцсети могут влиять на настроение. Несколько советов:\n\n⏱️ **Ограничь время:** 2-3 часа в день максимум\n🔕 **Отключи уведомления** вечером\n📱 **Удали триггерные аккаунты**, если они вызывают негативные эмоции\n🎨 **Подписывайся на позитивный контент**\n\nКак часто ты проверяешь соцсети?";
    }

    // Depression symptoms
    if (lowercaseMessage.includes("грустно") || lowercaseMessage.includes("депрессия") || lowercaseMessage.includes("пусто")) {
      return "Спасибо, что поделился этим. Такие чувства важно не игнорировать:\n\n💙 **Что может помочь:**\n• Поговори с кем-то близким\n• Физическая активность (даже 10 минут прогулки)\n• Запиши 3 вещи, за которые благодарен\n\n❗ **Если это длится больше 2 недель**, важно обратиться к психологу.\n\nХочешь записаться на встречу со школьным психологом?";
    }

    // Burnout
    if (lowercaseMessage.includes("устал") || lowercaseMessage.includes("выгорание") || lowercaseMessage.includes("нет сил")) {
      return "Звучит как выгорание. Важно восстановить ресурсы:\n\n🔋 **План восстановления:**\n• Приоритизируй сон (8 часов)\n• Добавь приятные активности (хобби, друзья)\n• Научись говорить \"нет\" лишним нагрузкам\n• Делай перерывы между задачами\n\n🎯 Что из этого ты можешь попробовать сегодня?";
    }

    // Default supportive response
    return "Я слышу тебя. Расскажи подробнее - что именно происходит? Чем больше ты поделишься, тем лучше я смогу помочь. 💙\n\nТы можешь спросить меня о:\n• Экзаменационном стрессе\n• Тревоге и беспокойстве\n• Проблемах со сном\n• Соцсетях и их влиянии\n• Отношениях с друзьями";
  };

  const handleSend = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(inputMessage),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/student/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold">ИИ-ассистент</h1>
                <p className="text-xs text-muted-foreground">Всегда на связи</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-primary text-white"
                      : "bg-card border"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="flex items-start gap-2 mb-2">
                      <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                        <Brain className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">
                        ИИ-ассистент
                      </span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed whitespace-pre-line">
                    {message.content}
                  </p>
                  <p
                    className={`text-xs mt-2 ${
                      message.role === "user" ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString("ru-RU", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-card border rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t bg-card sticky bottom-0">
        <div className="container mx-auto px-4 py-4 max-w-4xl">
          <Card className="p-2">
            <div className="flex gap-2">
              <Input
                placeholder="Напишите сообщение..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 border-0 focus-visible:ring-0"
              />
              <Button
                onClick={handleSend}
                disabled={!inputMessage.trim() || isTyping}
                size="icon"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </Card>

          <p className="text-xs text-muted-foreground text-center mt-2">
            ИИ-ассистент может ошибаться. При серьезных проблемах обратитесь к психологу.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
