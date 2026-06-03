"use client"
import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAddMovementPatternMutation, useDeleteMovementPatternMutation, useGetMovementPatternByIdQuery } from "@/store/services/exerrciseCatalog";
import { useGetMovementPatternQuery } from "@/store/services/master";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import type { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";

const schema = z.object({ value: z.string().min(1) });

export default function MovementPatterns({ exerciseType }: { exerciseType: EXERCISE_TYPE_ENUM }) {
  const { id } = useParams();
  const { control, handleSubmit, reset } = useForm({ resolver: zodResolver(schema) });
  const { data: masterList } = useGetMovementPatternQuery();
  const { data: items = [], refetch } = useGetMovementPatternByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [add] = useAddMovementPatternMutation();
  const [remove] = useDeleteMovementPatternMutation();

  const handleAdd = async (data: z.infer<typeof schema>) => {
    const res = await add({ exerciseId: Number(id), movementPatternId: Number(data.value) });
    if (res.data) { toast.success("Added"); refetch(); reset(); }
    else toast.error("Failed to add");
  };

  return (
    <form onSubmit={handleSubmit(handleAdd)}>
      <DialogHeader className="mb-4"><DialogTitle>Edit {exerciseType}</DialogTitle></DialogHeader>
      <div className="flex items-end gap-3">
        <Field className="flex-1">
          <FieldLabel>Select Movement Pattern</FieldLabel>
          <Controller name="value" control={control} render={({ field, fieldState }) => (
            <>
              <Select value={field.value ?? ""} onValueChange={field.onChange}>
                <SelectTrigger className="w-full">
                  <SelectValue display={masterList?.find(s => String(s.id) === field.value)?.name} />
                </SelectTrigger>
                <SelectContent>{masterList?.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>)}</SelectContent>
              </Select>
              {fieldState.error && <FieldError errors={[fieldState.error]} />}
            </>
          )} />
        </Field>
        <Button type="submit">Add</Button>
      </div>
      <Table className="mt-4">
        <TableHeader><TableRow><TableHead>Id</TableHead><TableHead>Movement Pattern</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
        <TableBody>{items.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.movementPattern}</TableCell>
            <TableCell><Button variant="destructive" type="button" onClick={async () => { await remove(item.id); refetch(); }}>Delete</Button></TableCell>
          </TableRow>
        ))}</TableBody>
      </Table>
    </form>
  );
}
