import { Button } from "@/components/ui/button"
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

export enum EXERCISE_TYPE_ENUM {
  BASIC_INFOMRMATION = "Basic Information",
  MUSCLES = "Muscles",
  EQUIPMENTS = "Equipments",
  CONTRAINDICATIONS = "Contraindications",
  FITNESS_GOALS = "Fitness Goals",
  FITNESS_LVEL = "Fitness Level",
  WORKOUT_TYPE = "Workout Type",
  MEDIAS = "Medias"

}

type props = {
  exerciseType: EXERCISE_TYPE_ENUM
}
export function CustomModalForExercise({ exerciseType }: props) {

  const displayFormBasedOnExerciseType = (exerciseType: EXERCISE_TYPE_ENUM) => {
    switch (exerciseType) {
      case EXERCISE_TYPE_ENUM.BASIC_INFOMRMATION:
        return <BasicInfomrationUpdate exerciseType={EXERCISE_TYPE_ENUM.MUSCLES} />

      case EXERCISE_TYPE_ENUM.MUSCLES:
        return <Muscles exerciseType={EXERCISE_TYPE_ENUM.MUSCLES} />

      case EXERCISE_TYPE_ENUM.EQUIPMENTS:
        return <Equipments exerciseType={EXERCISE_TYPE_ENUM.EQUIPMENTS} />

      case EXERCISE_TYPE_ENUM.CONTRAINDICATIONS:
        return <Contraindications exerciseType={EXERCISE_TYPE_ENUM.CONTRAINDICATIONS} />

      case EXERCISE_TYPE_ENUM.FITNESS_GOALS:
        return <FitnessGoals exerciseType={EXERCISE_TYPE_ENUM.FITNESS_GOALS} />

      case EXERCISE_TYPE_ENUM.FITNESS_LVEL:
        return <FitnessLevel exerciseType={EXERCISE_TYPE_ENUM.FITNESS_LVEL} />
      case EXERCISE_TYPE_ENUM.WORKOUT_TYPE:
        return <WorkoutType exerciseType={EXERCISE_TYPE_ENUM.WORKOUT_TYPE} />

      case EXERCISE_TYPE_ENUM.MEDIAS:
        return <Medias exerciseType={EXERCISE_TYPE_ENUM.MEDIAS} />
    }
  }
  return (
    <Dialog >
      <DialogTrigger render={<Button variant="outline" />}>
        Edit {exerciseType}
      </DialogTrigger>
      <DialogContent className="max-w-[90vw] w-full ">
        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
          {displayFormBasedOnExerciseType(exerciseType)}
        </div>

      </DialogContent>
    </Dialog>
  )
}
