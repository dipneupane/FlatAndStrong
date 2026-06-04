"use client"
import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAddPrerequisiteMutation, useDeletePrerequisiteMutation, useGetPrerequisiteByIdQuery, useGetExercisesQuery } from "@/store/services/exerrciseCatalog";
import { exerciseGroupBy } from "@/store/services/exerrciseCatalog/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import type { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";

const schema = z.object({ value: z.string().min(1) });

export default function Prerequisites({ exerciseType }: { exerciseType: EXERCISE_TYPE_ENUM }) {
  const { id } = useParams();
  const { control, handleSubmit, reset } = useForm({ resolver: zodResolver(schema) });
  const { data: exerciseGroups } = useGetExercisesQuery(exerciseGroupBy.Exercise);
  const exerciseOptions = useMemo(() =>
    exerciseGroups?.flatMap(g => g.exercises.map(e => ({ id: e.id, name: e.exerciseName }))) ?? [],
    [exerciseGroups]);
  const { data: items = [], refetch } = useGetPrerequisiteByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [add] = useAddPrerequisiteMutation();
  const [remove] = useDeletePrerequisiteMutation();

  const handleAdd = async (data: z.infer<typeof schema>) => {
    const res = await add({ exerciseId: Number(id), prerequisiteExerciseId: Number(data.value) });
    if (res.data) { toast.success("Added"); refetch(); reset(); }
    else toast.error("Failed to add");
  };

  return (
    <form onSubmit={handleSubmit(handleAdd)}>
      <DialogHeader className="mb-4"><DialogTitle>Edit {exerciseType}</DialogTitle></DialogHeader>
      <div className="flex items-end gap-3">
        <Field className="flex-1">
          <FieldLabel>Select Prerequisite Exercise</FieldLabel>
          <Controller name="value" control={control} render={({ field, fieldState }) => (
            <>
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue display={exerciseOptions.find(s => String(s.id) === field.value)?.name} />
                </SelectTrigger>
                <SelectContent>{exerciseOptions.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>)}</SelectContent>
              </Select>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </>
          )} />
        </Field>
        <Button type="submit">Add</Button>
      </div>
      <Table className="mt-4">
        <TableHeader><TableRow><TableHead>Id</TableHead><TableHead>Exercise</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
        <TableBody>{items.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.exerciseName}</TableCell>
            <TableCell><Button variant="destructive" type="button" onClick={async () => { await remove(item.id); refetch(); }}>Delete</Button></TableCell>
          </TableRow>
        ))}</TableBody>
      </Table>
    </form>
  );
}
