export interface SignUpPreferences {
  genderId:                 number;
  ageRangeId:               number;
  heightInCm:               number;
  weightInKg:               number;
  languageId:               number;
  measurementUnitId:        number;
  trainingExperienceId:     number | null;
  fitnessLevel:             string;
  fitnessGoal:              string;
  trainingStyle:            string;
  sessionDurationInMinutes: number;
  userTimeZone:             string;
  workoutTime:              string;
  days:                     string[];
  equipments:               string[];
  injuries:                 string[];
}

export interface SignUpByEmailRequest {
  email:       string;
  password:    string;
  preferences: SignUpPreferences;
}

export interface SignUpByGoogleRequest {
  idToken:     string;
  preferences: SignUpPreferences;
}
