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
import { useAddMuscleMutation, useDeleteMuscleMutation, useGetMuscleByIdQuery } from "@/store/services/exerrciseCatalog";
import { addMuscleReq } from "@/store/services/exerrciseCatalog/types";
import { useGetMusclePairQuery, useGetMuscleQuery } from "@/store/services/master";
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
  muscle: z
    .string(),
  musclePair: z
    .string(),
})

const Muscles = ({ exerciseType }: props) => {
  const { control, formState: { errors }, handleSubmit: onSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {

    }
  });
  const { id } = useParams();

  const { data: muscleData } = useGetMuscleQuery();
  const { data: musclePair } = useGetMusclePairQuery();
  const [addMuscles] = useAddMuscleMutation();
  const { data: muclesById, refetch: refetchMuscleById } = useGetMuscleByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [deleteMuscle] = useDeleteMuscleMutation();
  const musclesDataById = useMemo(() => muclesById ?? [], [muclesById])
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    const reqData: addMuscleReq = {
      exerciseId: Number(id),
      muscleId: Number(data.muscle),
      musclePairId: Number(data.musclePair)
    }
    const addMusclesRes = await addMuscles(reqData);
    if (addMusclesRes.data) {
      toast("Muscles Added")
      refetchMuscleById();
    }
    else {
      toast("error adding muscles")
    }
  }

  const handleDelete = async (id: number) => {
    const deleteRes = await deleteMuscle(id);
    if (deleteRes) {
      toast("muscle deleted")
      refetchMuscleById();
    }
    if (deleteRes.error) {
      toast("error deleting muscle")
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
            <FieldLabel>Select Muscle</FieldLabel>
            <Controller
              name="muscle"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(val) => field.onChange(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      display={muscleData?.find((s) => String(s.id) == String(field.value))?.name}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {muscleData?.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.muscle && <FieldError errors={[errors.muscle]} />}
          </Field>
        </div>
        <div className="flex-1">
          <Field>
            <FieldLabel>Select Muscle Pair</FieldLabel>
            <Controller
              name="musclePair"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(val) => field.onChange(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      display={musclePair?.find((s) => String(s.id) == String(field.value))?.name}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {musclePair?.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.musclePair && <FieldError errors={[errors.musclePair]} />}
          </Field>
        </div>
        <Button type="submit">Add</Button>
      </div>

      <div className="w-full mt-4">
       
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Muscle</TableHead>
              <TableHead>Muscle Paid</TableHead>
              <TableHead >Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>

              {
                musclesDataById?.map((data) => {
                  return <TableRow key={data.id}>
                    <TableCell>{data.id}</TableCell>
                    <TableCell>{data.muscle}</TableCell>
                    <TableCell>{data.musclePair}</TableCell>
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

export default Muscles
