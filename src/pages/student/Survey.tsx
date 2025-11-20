import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ProgressBar } from "@/components/survey/ProgressBar";
import { QuestionCard } from "@/components/survey/QuestionCard";
import { comprehensiveSurvey, quickSurvey } from "@/data/surveyQuestions";
import { Answer, SurveyProgress } from "@/types/survey";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const SurveyPage = () => {
  const { surveyId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const survey = surveyId === "comprehensive" ? comprehensiveSurvey : quickSurvey;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showExitDialog, setShowExitDialog] = useState(false);

  const currentQuestion = survey.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === survey.questions.length - 1;

  // Загрузка прогресса из localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem(`survey_progress_${surveyId}`);
    if (savedProgress) {
      const progress: SurveyProgress = JSON.parse(savedProgress);
      setAnswers(progress.answers);
      setCurrentQuestionIndex(progress.currentQuestionIndex);
      
      toast({
        title: "Прогресс восстановлен",
        description: "Вы можете продолжить с того места, где остановились",
      });
    }
  }, [surveyId, toast]);

  // Автосохранение прогресса
  useEffect(() => {
    if (answers.length > 0) {
      const progress: SurveyProgress = {
        surveyId: survey.id,
        currentQuestionIndex,
        answers,
        startedAt: new Date(),
        lastUpdatedAt: new Date(),
      };
      localStorage.setItem(`survey_progress_${surveyId}`, JSON.stringify(progress));
    }
  }, [answers, currentQuestionIndex, surveyId, survey.id]);

  // Предупреждение при выходе
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (answers.length > 0) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [answers]);

  const getCurrentAnswer = () => {
    return answers.find((a) => a.questionId === currentQuestion.id);
  };

  const handleAnswer = (value: number | string) => {
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      value,
    };

    setAnswers((prev) => {
      const filtered = prev.filter((a) => a.questionId !== currentQuestion.id);
      return [...filtered, newAnswer];
    });
  };

  const handleNext = () => {
    const currentAnswer = getCurrentAnswer();

    if (currentQuestion.required && !currentAnswer) {
      toast({
        title: "Ответ обязателен",
        description: "Пожалуйста, выберите ответ перед продолжением",
        variant: "destructive",
      });
      return;
    }

    if (isLastQuestion) {
      // Показываем финальное подтверждение
      setShowExitDialog(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Сохранение результата
    const response = {
      id: Date.now().toString(),
      studentId: 1, // TODO: Get from auth
      surveyId: survey.id,
      surveyType: survey.type,
      answers,
      completedAt: new Date(),
    };

    localStorage.setItem(`survey_response_${response.id}`, JSON.stringify(response));
    localStorage.removeItem(`survey_progress_${surveyId}`);

    toast({
      title: "Опрос завершён!",
      description: "Анализируем ваши ответы...",
    });

    // Переход к результатам
    setTimeout(() => {
      navigate(`/student/results/${response.id}`);
    }, 1500);
  };

  const handleExit = () => {
    setShowExitDialog(true);
  };

  const confirmExit = () => {
    navigate("/student/dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={handleExit}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Выйти
            </Button>
            <h1 className="font-semibold text-lg hidden md:block">{survey.title}</h1>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <ProgressBar
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={survey.totalQuestions}
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="p-6 md:p-8">
          <QuestionCard
            question={currentQuestion}
            selectedValue={getCurrentAnswer()?.value}
            onAnswer={handleAnswer}
          />

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад
            </Button>

            {isLastQuestion ? (
              <Button onClick={handleNext} className="gap-2">
                Завершить
                <Check className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleNext}>
                Далее
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Exit/Submit Confirmation Dialog */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {isLastQuestion ? "Завершить опрос?" : "Выйти из опроса?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {isLastQuestion
                ? "Вы уверены, что хотите отправить свои ответы? После отправки изменить ответы будет невозможно."
                : "Ваш прогресс будет сохранён, и вы сможете продолжить позже."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction onClick={isLastQuestion ? handleSubmit : confirmExit}>
              {isLastQuestion ? "Отправить" : "Выйти"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SurveyPage;
