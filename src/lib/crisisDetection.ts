/**
 * Детекция кризисных ключевых слов в сообщениях
 */

const crisisKeywords = [
    "не хочу жить",
    "хочу умереть",
    "суицид",
    "покончить с собой",
    "самоубийство",
    "убить себя",
    "навредить себе",
    "порезать себя",
    "нет смысла жить",
    "лучше умру",
    "хочу исчезнуть",
    "никому не нужен",
    "всем будет лучше без меня",
    "устал от жизни",
    "больше не могу",
  ];
  
  export interface CrisisDetectionResult {
    isCrisis: boolean;
    detectedKeywords: string[];
    severity: "low" | "medium" | "high" | "critical";
    recommendedAction: string;
  }
  
  /**
   * Проверяет сообщение на наличие кризисных ключевых слов
   */
  export function detectCrisis(message: string): CrisisDetectionResult {
    const lowerMessage = message.toLowerCase();
    const detected: string[] = [];
  
    crisisKeywords.forEach((keyword) => {
      if (lowerMessage.includes(keyword)) {
        detected.push(keyword);
      }
    });
  
    if (detected.length === 0) {
      return {
        isCrisis: false,
        detectedKeywords: [],
        severity: "low",
        recommendedAction: "none",
      };
    }
  
    // Определение severity
    const directSuicideKeywords = [
      "суицид",
      "самоубийство",
      "убить себя",
      "покончить с собой",
    ];
  
    const hasDirect = detected.some((k) =>
      directSuicideKeywords.some((d) => k.includes(d))
    );
  
    const severity = hasDirect ? "critical" : detected.length >= 2 ? "high" : "medium";
  
    return {
      isCrisis: true,
      detectedKeywords: detected,
      severity,
      recommendedAction: severity === "critical" 
        ? "immediate_intervention" 
        : "notify_psychologist",
    };
  }
  
  /**
   * Генерирует экстренное сообщение для пользователя
   */
  export function generateCrisisMessage(): string {
    return `⚠️ Мне очень важно то, что ты поделился этим. Твоя жизнь имеет огромную ценность.
  
  📞 **Немедленно обратись за помощью:**
  • Кризисная линия: **150** (круглосуточно, бесплатно)
  • Школьный психолог уведомлён
  
  Ты не один. Есть люди, которые хотят помочь тебе прямо сейчас. ❤️`;
  }
  
  /**
   * Создаёт alert для психолога
   */
  export function createPsychologistAlert(
    studentId: number,
    message: string,
    detectedKeywords: string[]
  ): string {
    return `⚠️ СРОЧНО: Обнаружено кризисное сообщение от студента ID ${studentId}.
  Ключевые слова: ${detectedKeywords.join(", ")}
  Сообщение: "${message.slice(0, 100)}..."
  Требуется немедленная реакция.`;
  }
  