export type addExerciseReqDto = {
  displayName: string;
  minSets: number;
  maxSets: number;
  minReps: number;
  maxReps: number;
  minWeightInKg: number;
  maxWeightInKg: number;
  restTimeSeconds: number;
  estimatedDurationPerSetSeconds: number;
  metValue: number;
  impactLevelId: number;
  energySystemId: number;
  lateralityId: number;
  progressionExerciseId: number;
  regressionExerciseId: number;
  isTimed: boolean;
  isActive: boolean;
};

export type updateExerciseReqDto = {
  id: number;
  displayName: string;
  minSets: number;
  maxSets: number;
  minReps: number;
  maxReps: number;
  minWeightInKg: number;
  maxWeightInKg: number;
  restTimeSeconds: number;
  estimatedDurationPerSetSeconds: number;
  metValue: number;
  impactLevelId: number;
  energySystemId: number;
  lateralityId: number;
  progressionExerciseId: number;
  regressionExerciseId: number;
  isTimed: boolean;
};

export type basicInfromationDto = updateExerciseReqDto;

export type exerciseDto = {
  id: number;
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

export type exerciseByIdDto = {
  id: number;
  items: { title: string; count: number; isComplete: boolean }[];
  isComplete: boolean;
};

// Muscle
export type muscleDto = { id: number; muscle: string; musclePair: string };
export type addMuscleReq = { exerciseId: number; muscleId: number; musclePairId: number };

// Equipment
export type equipmentDto = { id: number; equipment: string };
export type addEquipmentReq = { exerciseId: number; equipmentId: number };

// Contraindication
export type contraindication = { id: number; injury: string };
export type addContraindicationReq = { exerciseId: number; injuryId: number };

// Fitness Goal
export type fitnessGoalDto = { id: number; fitnessGoal: string };
export type addFitnessGoalsReq = { exerciseId: number; fitnessGoalId: number };

// Fitness Level
export type fitnessLevelDto = { id: number; fitnessLevel: string };
export type addFitnessLevelReq = { exerciseId: number; fitnessLevelId: number };

// Workout Type
export type workoutType = { id: number; workoutType: string };
export type addWorkoutReq = { exerciseId: number; workTypeId: number };

// Exercise Type
export type exerciseTypeDto = { id: number; exerciseType: string };
export type addExerciseTypeReq = { exerciseId: number; exerciseTypeId: number };

// Difficulty Level
export type difficultyLevelDto = { id: number; difficultyLevel: string };
export type addDifficultyLevelReq = { exerciseId: number; difficultyLevelId: number };

// Movement Pattern
export type movementPatternDto = { id: number; movementPattern: string };
export type addMovementPatternReq = { exerciseId: number; movementPatternId: number };

// Body Position
export type bodyPositionDto = { id: number; bodyPosition: string };
export type addBodyPositionReq = { exerciseId: number; bodyPositionId: number };

// Plane of Motion
export type planeOfMotionDto = { id: number; planeOfMotion: string };
export type addPlaneOfMotionReq = { exerciseId: number; planeOfMotionId: number };

// Substitute
export type substituteDto = { id: number; exerciseName: string };
export type addSubstituteReq = { exerciseId: number; substituteExerciseId: number };

// Prerequisite
export type prerequisiteDto = { id: number; exerciseName: string };
export type addPrerequisiteReq = { exerciseId: number; prerequisiteExerciseId: number };

// Cue
export type cueDto = {
  id: number;
  instructionEn: string;
  instructionNp: string;
  commonMistakesEn: string;
  commonMistakesNp: string;
};
export type addCueReq = {
  exerciseId: number;
  instructionEn: string;
  instructionNp: string;
  commonMistakesEn: string;
  commonMistakesNp: string;
};

// Media
export type listMedia = {
  mediaType: string;
  medias: { id: number; url: string }[];
};
