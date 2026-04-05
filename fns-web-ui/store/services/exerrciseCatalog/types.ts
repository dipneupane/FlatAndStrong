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
