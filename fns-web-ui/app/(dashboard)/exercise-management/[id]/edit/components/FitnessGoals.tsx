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

import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";
import { useAddContraindicationMutation, useAddFitnessGoalsMutation, useDeleteContraindicationMutation, useDeleteFitnessGoalMutation, useGetContraindicationByIdQuery, useGetFitnessGoalByIdQuery } from "@/store/services/exerrciseCatalog";
import { useGetFitnessGoalQuery, useGetInjuryQuery } from "@/store/services/master";
import { addContraindicationReq, addFitnessGoalsReq } from "@/store/services/exerrciseCatalog/types";
type props = {
  exerciseType: EXERCISE_TYPE_ENUM
}

const formSchema = z.object({
  fitnessGoal: z
    .string()
})

const FitnessGoals = ({ exerciseType }: props) => {
  const { control, formState: { errors }, handleSubmit: onSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {

    }
  });
  const { id } = useParams();

  const { data: fitnessGoalsList } = useGetFitnessGoalQuery();
  const [addFitnessGoals] = useAddFitnessGoalsMutation();
  const { data: getFitnessGoalsById, refetch: refetchcontraindication } = useGetFitnessGoalByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [deleteFitnessGoals] = useDeleteFitnessGoalMutation();
  const getFitnessGoalsByIdData = useMemo(() => getFitnessGoalsById ?? [], [getFitnessGoalsById])
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    const reqData: addFitnessGoalsReq = {
      exerciseId: Number(id),
      fitnessGoalId: Number(data.fitnessGoal),
    }
    const addFitnessGoalsRes = await addFitnessGoals(reqData);
    if (addFitnessGoalsRes.data) {
      toast("fitness goals Added")
      refetchcontraindication();
    }
    else {
      toast("error adding fitness goals")
    }
  }

  const handleDelete = async (id: number) => {
    const deleteRes = await deleteFitnessGoals(id);
    if (deleteRes) {
      toast("fitness goals deleted")
      refetchcontraindication();
    }
    if (deleteRes.error) {
      toast("error deleting fitness goals")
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
            <FieldLabel>Select Fitness Goals</FieldLabel>
            <Controller
              name="fitnessGoal"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(val) => field.onChange(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      display={fitnessGoalsList?.find((s) => String(s.id) == String(field.value))?.name}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {fitnessGoalsList?.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.fitnessGoal && <FieldError errors={[errors.fitnessGoal]} />}
          </Field>
        </div>
        <Button type="submit">Add</Button>
      </div>

      <div className="w-full mt-4">

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Fitness Goal Name</TableHead>
              <TableHead >Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>

            {
              getFitnessGoalsByIdData?.map((data) => {
                return <TableRow key={data.id}>
                  <TableCell>{data.id}</TableCell>
                  <TableCell>{data.fitnessGoal}</TableCell>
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

export default FitnessGoals
