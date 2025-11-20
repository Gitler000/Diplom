import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, MessageCircle, BarChart3, ArrowRight, CheckCircle, Shield, Users, Sparkles, FileText, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 py-20 sm:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Brain className="w-4 h-4" />
              <span>ИИ-платформа психологической поддержки</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
              Психологический анализ для школьников
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Современная система анализа психологического состояния учащихся 9-11 классов с помощью искусственного интеллекта
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8" asChild>
                <Link to="/login">
                  Начать тестирование
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" asChild>
                <Link to="/register">
                  Регистрация
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Возможности платформы
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Комплексный подход к оценке психологического состояния с использованием современных технологий
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Научные методики</h3>
              <p className="text-muted-foreground leading-relaxed">
                Используем проверенные психологические тесты: PHQ-9, GAD-7, оценка выгорания и стресса от соцсетей
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                <MessageCircle className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">ИИ-ассистент 24/7</h3>
              <p className="text-muted-foreground leading-relaxed">
                Поддерживающий чат-бот с эмпатичным подходом. Всегда готов выслушать и дать совет
              </p>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <Brain className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Умный анализ</h3>
              <p className="text-muted-foreground leading-relaxed">
                ИИ анализирует ответы и дает персонализированные рекомендации на основе данных
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Как это работает
            </h2>
            <p className="text-lg text-muted-foreground">
              Три простых шага к пониманию своего состояния
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Пройдите тест</h3>
              <p className="text-muted-foreground">
                Ответьте на вопросы анкеты в удобном темпе. Это займет 10-25 минут
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Получите анализ</h3>
              <p className="text-muted-foreground">
                ИИ проанализирует ваши ответы и оценит уровень стресса, тревожности и других показателей
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Действуйте</h3>
              <p className="text-muted-foreground">
                Получите персональные рекомендации и при необходимости свяжитесь с психологом
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Почему выбирают нас
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Конфиденциальность</h4>
                    <p className="text-muted-foreground">Все данные защищены и доступны только вам и школьному психологу</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Безопасность</h4>
                    <p className="text-muted-foreground">Современные методы шифрования и защиты персональных данных</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Users className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Профессиональная поддержка</h4>
                    <p className="text-muted-foreground">Квалифицированные психологи всегда готовы помочь</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12">
              <div className="bg-card rounded-xl p-6 shadow-lg mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Анализ завершен</div>
                    <div className="text-sm text-muted-foreground">PHQ-9: 12 баллов</div>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-warning w-2/3"></div>
                </div>
              </div>
              <div className="bg-card rounded-xl p-6 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-2">ИИ-ассистент</div>
                    <p className="text-sm leading-relaxed">
                      "Я вижу, что уровень стресса повышен. Давай обсудим, что тебя беспокоит? 💙"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Готовы начать?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Присоединяйтесь к тысячам учеников, которые уже заботятся о своем психологическом здоровье
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
            <Link to="/register">
              Создать аккаунт
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 Psychology Analysis System. Все права защищены.</p>
          <p className="text-sm mt-2">
            В случае кризиса звоните: 150 (круглосуточно, бесплатно)
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
