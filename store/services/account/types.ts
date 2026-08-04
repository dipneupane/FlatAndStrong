export interface SignUpPreferences {
  genderId:                 number;
  ageRangeId:               number;
  heightInCm:               number;
  weightInKg:               number;
  languageId:               number;
  measurementUnitId:        number;
  fitnessLevel:             string;
  fitnessGoal:              string;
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
