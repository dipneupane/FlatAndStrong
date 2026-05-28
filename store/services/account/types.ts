export interface SignUpPreferences {
  genderId: number;
  languageId: number;
  measurementUnitId: number;
  fitnessLevelId: number;
  fitnessGoalId: number;
  sessionDurationInMinutes: number;
  userTimeZone: string;
  workoutTime: string;
  dayIds: number[];
  equipmentIds: number[];
  contraindicationIds: number[];
}

export interface SignUpByEmailRequest {
  email: string;
  password: string;
  preferences: SignUpPreferences;
}
