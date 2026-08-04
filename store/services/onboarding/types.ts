export interface WorkoutDayEntry {
  dayId: number;
  preferredTime: string;
}

export interface UpdateProfileRequest {
  nickName:            string;
  planName:            string;
  fitnessLevelId:      number;
  fitnessGoalId:       number;
  sessionDuration:     number;
  equipmentIds:        number[];
  contraindicationIds: number[];
  workoutDays:         WorkoutDayEntry[];
}

export interface UpdateProfileResponse {
  token: string;
}
