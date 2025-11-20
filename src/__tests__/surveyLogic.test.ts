import { describe, it, expect } from "vitest";
import {
  calculatePHQ9Score,
  interpretPHQ9,
  calculateGAD7Score,
  interpretGAD7,
  calculateBurnoutScore,
  interpretBurnout,
  calculateOverallRisk,
} from "../lib/surveyLogic";
import { Answer } from "../types/survey";

describe("PHQ-9 Scoring", () => {
  it("should calculate PHQ-9 score correctly", () => {
    const answers: Answer[] = [
      { questionId: "phq9_1", value: 2 },
      { questionId: "phq9_2", value: 3 },
      { questionId: "phq9_3", value: 2 },
      { questionId: "phq9_4", value: 2 },
      { questionId: "phq9_5", value: 1 },
      { questionId: "phq9_6", value: 2 },
      { questionId: "phq9_7", value: 1 },
      { questionId: "phq9_8", value: 1 },
      { questionId: "phq9_9", value: 0 },
    ];

    const score = calculatePHQ9Score(answers);
    expect(score).toBe(14); // 2+3+2+2+1+2+1+1+0 = 14
  });

  it("should not exceed maximum score of 27", () => {
    const answers: Answer[] = Array.from({ length: 9 }, (_, i) => ({
      questionId: `phq9_${i + 1}`,
      value: 5, // Invalid high value
    }));

    const score = calculatePHQ9Score(answers);
    expect(score).toBeLessThanOrEqual(27);
  });

  it("should interpret PHQ-9 severity correctly", () => {
    expect(interpretPHQ9(3).severity).toBe("minimal");
    expect(interpretPHQ9(7).severity).toBe("mild");
    expect(interpretPHQ9(12).severity).toBe("moderate");
    expect(interpretPHQ9(17).severity).toBe("moderately-severe");
    expect(interpretPHQ9(23).severity).toBe("severe");
  });
});

describe("GAD-7 Scoring", () => {
  it("should calculate GAD-7 score correctly", () => {
    const answers: Answer[] = [
      { questionId: "gad7_1", value: 2 },
      { questionId: "gad7_2", value: 2 },
      { questionId: "gad7_3", value: 3 },
      { questionId: "gad7_4", value: 2 },
      { questionId: "gad7_5", value: 1 },
      { questionId: "gad7_6", value: 2 },
      { questionId: "gad7_7", value: 1 },
    ];

    const score = calculateGAD7Score(answers);
    expect(score).toBe(13); // 2+2+3+2+1+2+1 = 13
  });

  it("should not exceed maximum score of 21", () => {
    const answers: Answer[] = Array.from({ length: 7 }, (_, i) => ({
      questionId: `gad7_${i + 1}`,
      value: 4, // Invalid high value
    }));

    const score = calculateGAD7Score(answers);
    expect(score).toBeLessThanOrEqual(21);
  });

  it("should interpret GAD-7 severity correctly", () => {
    expect(interpretGAD7(3).severity).toBe("minimal");
    expect(interpretGAD7(7).severity).toBe("mild");
    expect(interpretGAD7(12).severity).toBe("moderate");
    expect(interpretGAD7(18).severity).toBe("severe");
  });
});

describe("Burnout Scoring", () => {
  it("should calculate burnout score as percentage", () => {
    const answers: Answer[] = [
      { questionId: "burnout_1", value: 4 },
      { questionId: "burnout_2", value: 5 },
      { questionId: "burnout_3", value: 3 },
    ];

    const score = calculateBurnoutScore(answers);
    // (4+5+3) / (3*5) * 100 = 12/15 * 100 = 80
    expect(score).toBe(80);
  });

  it("should interpret burnout level correctly", () => {
    expect(interpretBurnout(20).level).toBe("low");
    expect(interpretBurnout(40).level).toBe("moderate");
    expect(interpretBurnout(65).level).toBe("high");
    expect(interpretBurnout(85).level).toBe("critical");
  });
});

describe("Overall Risk Calculation", () => {
  it("should return CRITICAL for severe depression", () => {
    const risk = calculateOverallRisk(23, 10, 50);
    expect(risk).toBe("CRITICAL");
  });

  it("should return HIGH for multiple high scores", () => {
    const risk = calculateOverallRisk(16, 12, 65);
    expect(risk).toBe("HIGH");
  });

  it("should return MEDIUM for moderate scores", () => {
    const risk = calculateOverallRisk(11, 6, 45);
    expect(risk).toBe("MEDIUM");
  });

  it("should return LOW for minimal scores", () => {
    const risk = calculateOverallRisk(3, 2, 20);
    expect(risk).toBe("LOW");
  });
});
