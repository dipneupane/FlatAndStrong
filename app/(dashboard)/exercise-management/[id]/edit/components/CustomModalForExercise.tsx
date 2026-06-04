"use client"

import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTrigger
} from "@/components/ui/dialog"
import Muscles from "./Muscles"
import Equipments from "./Equipments"
import Contraindications from "./Contraindications"
import FitnessGoals from "./FitnessGoals"
import FitnessLevel from "./FitnessLevel"
import WorkoutType from "./WorkoutType"
import Medias from "./Medias"
import { BasicInfomrationUpdate } from "./BasicInformation"
import ExerciseTypes from "./ExerciseTypes"
import DifficultyLevels from "./DifficultyLevels"
import MovementPatterns from "./MovementPatterns"
import BodyPositions from "./BodyPositions"
import PlanesOfMotion from "./PlanesOfMotion"
import Substitutes from "./Substitutes"
import Prerequisites from "./Prerequisites"
import Cues from "./Cues"

export enum EXERCISE_TYPE_ENUM {
  BASIC_INFOMRMATION = "Basic Information",
  MUSCLES = "Muscles",
  EQUIPMENTS = "Equipments",
  CONTRAINDICATIONS = "Contraindications",
  FITNESS_GOALS = "Fitness Goals",
  FITNESS_LVEL = "Fitness Level",
  WORKOUT_TYPE = "Workout Type",
  MEDIAS = "Medias",
  CUES = "Cues",
  EXERCISE_TYPES = "Exercise Types",
  DIFFICULTY_LEVELS = "Difficulty Levels",
  MOVEMENT_PATTERNS = "Movement Patterns",
  BODY_POSITIONS = "Body Positions",
  PLANES_OF_MOTION = "Planes of Motion",
  SUBSTITUTES = "Substitutes",
  PREREQUISITES = "Prerequisites",
}

type props = {
  exerciseType: EXERCISE_TYPE_ENUM
}

export function CustomModalForExercise({ exerciseType }: props) {

  const renderContent = (type: EXERCISE_TYPE_ENUM) => {
    switch (type) {
      case EXERCISE_TYPE_ENUM.BASIC_INFOMRMATION:   return <BasicInfomrationUpdate />
      case EXERCISE_TYPE_ENUM.MUSCLES:              return <Muscles exerciseType={type} />
      case EXERCISE_TYPE_ENUM.EQUIPMENTS:           return <Equipments exerciseType={type} />
      case EXERCISE_TYPE_ENUM.CONTRAINDICATIONS:    return <Contraindications exerciseType={type} />
      case EXERCISE_TYPE_ENUM.FITNESS_GOALS:        return <FitnessGoals exerciseType={type} />
      case EXERCISE_TYPE_ENUM.FITNESS_LVEL:         return <FitnessLevel exerciseType={type} />
      case EXERCISE_TYPE_ENUM.WORKOUT_TYPE:         return <WorkoutType exerciseType={type} />
      case EXERCISE_TYPE_ENUM.MEDIAS:               return <Medias exerciseType={type} />
      case EXERCISE_TYPE_ENUM.CUES:                 return <Cues exerciseType={type} />
      case EXERCISE_TYPE_ENUM.EXERCISE_TYPES:       return <ExerciseTypes exerciseType={type} />
      case EXERCISE_TYPE_ENUM.DIFFICULTY_LEVELS:    return <DifficultyLevels exerciseType={type} />
      case EXERCISE_TYPE_ENUM.MOVEMENT_PATTERNS:    return <MovementPatterns exerciseType={type} />
      case EXERCISE_TYPE_ENUM.BODY_POSITIONS:       return <BodyPositions exerciseType={type} />
      case EXERCISE_TYPE_ENUM.PLANES_OF_MOTION:     return <PlanesOfMotion exerciseType={type} />
      case EXERCISE_TYPE_ENUM.SUBSTITUTES:          return <Substitutes exerciseType={type} />
      case EXERCISE_TYPE_ENUM.PREREQUISITES:        return <Prerequisites exerciseType={type} />
      default:                                      return null
    }
  }

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" size="icon-sm" />}>
        <Pencil className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col gap-0 p-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          {renderContent(exerciseType)}
        </div>
      </DialogContent>
    </Dialog>
  )
}
