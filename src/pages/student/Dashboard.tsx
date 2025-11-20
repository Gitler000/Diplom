import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, MessageCircle, FileText, LogOut, Clock, CheckCircle, PlayCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const StudentDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.role !== "student") {
      navigate("/login");
      return;
    }
    setUser(parsedUser);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    toast({
      title: "Выход выполнен",
      description: "До скорой встречи!",
    });
    navigate("/login");
  };

  const surveys = [
    {
      id: 1,
      title: "Быстрая проверка",
      description: "10 вопросов о текущем состоянии",
      duration: "5 минут",
      status: "not-started" as const,
    },
    {
      id: 2,
      title: "Полное обследование",
      description: "Комплексная оценка: PHQ-9, GAD-7, выгорание, соцсети",
      duration: "25 минут",
      status: "not-started" as const,
    },
  ];

  const completedSurveys = [
    {
      id: 1,
      date: "15 марта 2025",
      type: "Полное обследование",
      riskLevel: "medium" as const,
      phq9: 12,
      gad7: 9,
    },
  ];

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-success bg-success/10";
      case "medium":
        return "text-warning bg-warning/10";
      case "high":
        return "text-destructive bg-destructive/10";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  const getRiskLevelText = (level: string) => {
    switch (level) {
      case "low":
        return "Низкий";
      case "medium":
        return "Средний";
      case "high":
        return "Высокий";
      default:
        return "Неизвестно";
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-semibold">Психологическая платформа</h1>
                <p className="text-sm text-muted-foreground">Личный кабинет ученика</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Выход
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome */}
            <div>
              <h2 className="text-3xl font-bold mb-2">Привет, {user.name.split(" ")[0]}! 👋</h2>
              <p className="text-muted-foreground">
                Добро пожаловать на платформу психологической поддержки
              </p>
            </div>

            {/* Available Surveys */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Доступные тесты</h3>
              <div className="grid gap-4">
                {surveys.map((survey) => (
                  <Card key={survey.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{survey.title}</CardTitle>
                          <CardDescription className="mt-1">
                            {survey.description}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{survey.duration}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {survey.status === "not-started" && (
                            <>
                              <PlayCircle className="w-5 h-5 text-muted-foreground" />
                              <span className="text-sm text-muted-foreground">Не начат</span>
                            </>
                          )}
                        </div>
                        <Button asChild>
                          <Link to={`/student/survey/${survey.id}`}>
                            Начать тест
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Results History */}
            <div>
              <h3 className="text-xl font-semibold mb-4">История результатов</h3>
              {completedSurveys.length > 0 ? (
                <div className="space-y-4">
                  {completedSurveys.map((result) => (
                    <Card key={result.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <CheckCircle className="w-5 h-5 text-success" />
                              <h4 className="font-semibold">{result.type}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">{result.date}</p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(result.riskLevel)}`}>
                            {getRiskLevelText(result.riskLevel)}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Депрессия (PHQ-9)</p>
                            <div className="flex items-center gap-2">
                              <Progress value={(result.phq9 / 27) * 100} className="flex-1" />
                              <span className="text-sm font-medium">{result.phq9}/27</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Тревожность (GAD-7)</p>
                            <div className="flex items-center gap-2">
                              <Progress value={(result.gad7 / 21) * 100} className="flex-1" />
                              <span className="text-sm font-medium">{result.gad7}/21</span>
                            </div>
                          </div>
                        </div>

                        <Button variant="outline" className="w-full" asChild>
                          <Link to="/student/results">
                            Посмотреть детали
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="pt-6 text-center py-12">
                    <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      Вы еще не проходили тестирование
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Chatbot Card */}
            <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-3">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <CardTitle>ИИ-ассистент</CardTitle>
                <CardDescription>
                  Поддерживающий чат-бот всегда готов выслушать и помочь
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" asChild>
                  <Link to="/student/chat">
                    Открыть чат
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Рекомендации</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="w-1.5 bg-primary rounded-full"></div>
                    <p className="text-muted-foreground">
                      Практикуйте технику глубокого дыхания 4-7-8 перед сном
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 bg-secondary rounded-full"></div>
                    <p className="text-muted-foreground">
                      Ограничьте время в соцсетях до 3 часов в день
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 bg-accent rounded-full"></div>
                    <p className="text-muted-foreground">
                      Делайте 10-минутные перерывы каждый час учебы
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help */}
            <Card className="border-warning/50">
              <CardHeader>
                <CardTitle className="text-lg">Нужна помощь?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted-foreground">
                  Если чувствуете, что вам нужна профессиональная поддержка:
                </p>
                <div className="space-y-1">
                  <p className="font-medium">📞 Кризисная линия: 150</p>
                  <p className="text-muted-foreground text-xs">(24/7, бесплатно)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Floating Chat Button */}
      <Link to="/student/chat">
        <Button
          size="lg"
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </Link>
    </div>
  );
};

export default StudentDashboard;
