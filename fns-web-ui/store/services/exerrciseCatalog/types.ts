export type addExerciseReqDto = {
  uniqueName: string;
  displayName: string;
  slug: string;
  description: string;
  difficultyLevelId: number;
  exerciseTypeId: number;
  movementPatternId: number;
  bodyPositionId: number;
  lateralityId: number;
  planeOfMotionId: number;
  parentExerciseId: number;
  minSets: number;
  maxSets: number;
  minReps: number;
  maxReps: number;
  restTimeSeconds: number;
  cues: string;
};

export type exerciseDto = {
  id: 0;
  exerciseName: string;
  difficultyLevel: string;
  exerciseType: string;
  movementPattern: string;
  bodyPosition: string;
  laterality: string;
  planeOfMotion: string;
  variation: string;
  isActive: boolean;
};

export type exercisesListDto = {
  groupName: string;
  exercises: exerciseDto[];
};

export enum exerciseGroupBy {
  Exercise = 1,
  Difficulty = 2,
  ExerciseType = 3,
  MovementPattern = 4,
  BodyPosition = 5,
  Laterality = 6,
  PlaneOfMotion = 7,
  Variation = 8,
}
