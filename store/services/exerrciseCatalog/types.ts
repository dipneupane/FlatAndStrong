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
export type basicInfromationDto= updateExerciseReqDto;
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

export type exerciseByIdDto = {
  id: number;
  items: [
    {
      title: string;
      count: number;
      isComplete: boolean;
    },
  ];
  isComplete: boolean;
};

export type muscleDto = {
  id: number;
  muscle: string;
  musclePair: string;
};

export type addMuscleReq = {
  exerciseId: number;
  muscleId: number;
  musclePairId: number;
};

export type equipmentDto = {
  id: number;
  equipment: string;
};

export type addEquipmentReq = {
  exerciseId: number;
  equipmentId: number;
};

export type contraindication = {
  id: number;
  injury: string;
};

export type addContraindicationReq = {
  exerciseId: number;
  injuryId: number;
};

export type fitnessGoalDto = {
  id: number;
  fitnessGoal: string;
};

export type addFitnessGoalsReq = {
  exerciseId: number;
  fitnessGoalId: number;
};

export type addFitnessLevelReq = {
  exerciseId: number;
  fitnessLevelId: number;
};

export type addWorkoutReq = {
  exerciseId: number;
  workTypeId: number;
};
export type workoutType = {
  id: number;
  workoutType: string;
};
export type fitnessLevelDto = {
  id: number;
  fitnessLevel: string;
};

export type listMedia = {
  mediaType: string;
  medias: {
      id: number;
      url: string;
    }[];
};
