import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { useAddFitnessLevelMutation, useAddWorkoutTypeMutation, useDeleteFitnessLevelMutation, useDeleteWorkoutTypeMutation, useGetWorkoutTypeByIdQuery } from "@/store/services/exerrciseCatalog";
import { addFitnessLevelReq, addWorkoutReq } from "@/store/services/exerrciseCatalog/types";
import { useGetFitnessLevelQuery } from "@/store/services/master";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";
type props = {
  exerciseType: EXERCISE_TYPE_ENUM
}

const formSchema = z.object({
  workoutType: z
    .string()
})

const WorkoutType = ({ exerciseType }: props) => {
  const { control, formState: { errors }, handleSubmit: onSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {

    }
  });
  const { id } = useParams();

  const { data: fitnessLevelList } = useGetFitnessLevelQuery();
  const [addWorkoutType] = useAddWorkoutTypeMutation();
  const { data: getWorkoutTypeById, refetch } = useGetWorkoutTypeByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [deleteWorkoutType] = useDeleteWorkoutTypeMutation();
  const getWorkoutTypeByIdData = useMemo(() => getWorkoutTypeById ?? [], [getWorkoutTypeById])
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    const reqData: addWorkoutReq = {
      exerciseId: Number(id),
      workTypeId: Number(data.workoutType),
    }
    const addWorkoutTypeRes = await addWorkoutType(reqData);
    if (addWorkoutTypeRes.data) {
      toast("fitness level Added")
      refetch();
    }
    else {
      toast("error adding fitness level")
    }
  }

  const handleDelete = async (id: number) => {
    const deleteWorkoutTypeRes = await deleteWorkoutType(id);
    if (deleteWorkoutTypeRes) {
      toast("fitness level deleted")
      refetch();
    }
    if (deleteWorkoutTypeRes.error) {
      toast("error deleting fitness level")
    }
  }
  return (
    <form id="create-muscle-form" onSubmit={onSubmit(handleSubmit)}>
      <DialogHeader className="mb-4">
        <DialogTitle className="">Edit {exerciseType}</DialogTitle>
        {/* <DialogDescription>
          Make changes to form here.
        </DialogDescription> */}
      </DialogHeader>
      <div className="flex justify-baseline items-baseline gap-3">
        <div className="flex-1">
          <Field>
            <FieldLabel>Select Workout Type</FieldLabel>
            <Controller
              name="workoutType"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(val) => field.onChange(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      display={fitnessLevelList?.find((s) => String(s.id) == String(field.value))?.name}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {fitnessLevelList?.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.workoutType && <FieldError errors={[errors.workoutType]} />}
          </Field>
        </div>
        <Button type="submit">Add</Button>
      </div>

      <div className="w-full mt-4">

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Work Type  Name</TableHead>
              <TableHead >Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>

            {
              getWorkoutTypeByIdData?.map((data) => {
                return <TableRow key={data.id}>
                  <TableCell>{data.id}</TableCell>
                  <TableCell>{data.workoutType}</TableCell>
                  <TableCell> <Button variant="destructive" onClick={() => handleDelete(data.id)}>Delete</Button></TableCell>
                </TableRow>
              })

            }
          </TableBody>
        </Table>
      </div>
    </form>
  )
}

export default WorkoutType
