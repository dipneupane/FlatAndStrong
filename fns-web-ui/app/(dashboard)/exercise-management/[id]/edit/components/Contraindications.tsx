import { Button } from "@/components/ui/button"
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise"
type props={
  exerciseType:EXERCISE_TYPE_ENUM
}
const Contraindications = ({exerciseType}:props) => {
  return (
     <form>
          <DialogHeader>
            <DialogTitle>Edit {exerciseType}</DialogTitle>
            <DialogDescription>
              Make changes to form here.
            </DialogDescription>
          </DialogHeader>
          mid
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
  )
}

export default Contraindications
