export type MonthlyEvaluationGrade =
  | 'S'
  | 'A'
  | 'B'
  | 'C'

export interface MonthlyEvaluationBreakdown {
  averagePerformance: number
  averageMental: number
  averageFatigue: number
  bond: number
  officeEvaluation: number
  fatiguePenalty: number
}

export interface MonthlyEvaluationEffects {
  popularity: number
  bond: number
  officeEvaluation: number
}

export interface MonthlyEvaluationResult {
  grade: MonthlyEvaluationGrade
  score: number
  title: string
  summary: string
  reasons?: string[]
  breakdown: MonthlyEvaluationBreakdown
  effects: MonthlyEvaluationEffects
}