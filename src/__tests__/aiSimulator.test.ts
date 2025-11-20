import { describe, it, expect } from "vitest";
import {
  extractKeyThemes,
  generateRecommendations,
  calculateConfidence,
} from "../lib/aiSimulator";
import { Answer } from "../types/survey";

describe("Key Themes Extraction", () => {
  it("should extract exam stress theme", () => {
    const answers: Answer[] = [
      {
        questionId: "open_1",
        value: "Очень переживаю из-за экзаменов, особенно ЕНТ",
      },
    ];

    const themes = extractKeyThemes(answers);
    expect(themes).toContain("Экзаменационный стресс");
  });

  it("should extract multiple themes", () => {
    const answers: Answer[] = [
      {
        questionId: "open_1",
        value: "Проблемы с родителями и одиночество в школе",
      },
      {
        questionId: "open_2",
        value: "Часто сижу в соцсетях, чувствую усталость",
      },
    ];

    const themes = extractKeyThemes(answers);
    expect(themes.length).toBeGreaterThan(1);
    expect(themes).toContain("Отношения с родителями");
    expect(themes).toContain("Чувство одиночества");
  });

  it("should return general theme if no keywords found", () => {
    const answers: Answer[] = [
      {
        questionId: "open_1",
        value: "Всё хорошо",
      },
    ];

    const themes = extractKeyThemes(answers);
    expect(themes).toContain("Общее психологическое состояние");
  });

  it("should ignore empty answers", () => {
    const answers: Answer[] = [
      { questionId: "open_1", value: "" },
      { questionId: "open_2", value: "   " },
    ];

    const themes = extractKeyThemes(answers);
    expect(themes.length).toBeGreaterThan(0);
  });
});

describe("Recommendations Generation", () => {
  it("should recommend psychologist for high PHQ-9", () => {
    const recommendations = generateRecommendations(17, 5, 30, 2, []);
    expect(recommendations.some((r) => r.includes("психолог"))).toBe(true);
  });

  it("should recommend social media reduction for high usage", () => {
    const recommendations = generateRecommendations(5, 3, 20, 5, []);
    expect(recommendations.some((r) => r.includes("соцсет"))).toBe(true);
  });

  it("should recommend rest for high burnout", () => {
    const recommendations = generateRecommendations(8, 7, 75, 3, []);
    expect(recommendations.some((r) => r.includes("отдых"))).toBe(true);
  });

  it("should provide theme-specific recommendations", () => {
    const recommendations = generateRecommendations(
      10,
      8,
      40,
      3,
      ["Экзаменационный стресс", "Проблемы со сном"]
    );
    
    expect(recommendations.some((r) => r.includes("ЕНТ") || r.includes("экзамен"))).toBe(true);
    expect(recommendations.some((r) => r.includes("сон"))).toBe(true);
  });

  it("should limit recommendations to 7", () => {
    const recommendations = generateRecommendations(20, 18, 90, 6, [
      "Экзаменационный стресс",
      "Проблемы со сном",
      "Сравнение с другими",
    ]);
    
    expect(recommendations.length).toBeLessThanOrEqual(7);
  });
});

describe("Confidence Calculation", () => {
  it("should calculate confidence based on completion rate", () => {
    const confidence = calculateConfidence(10, 10);
    expect(confidence).toBe(95); // 100% completion = 95% confidence
  });

  it("should give lower confidence for partial completion", () => {
    const confidence = calculateConfidence(5, 10);
    expect(confidence).toBeLessThan(95);
    expect(confidence).toBeGreaterThan(70);
  });

  it("should have minimum confidence of 70%", () => {
    const confidence = calculateConfidence(0, 10);
    expect(confidence).toBeGreaterThanOrEqual(70);
  });
});
