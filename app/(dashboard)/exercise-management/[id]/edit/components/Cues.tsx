"use client"
import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldContent, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAddCueMutation, useDeleteCueMutation, useGetCueByIdQuery } from "@/store/services/exerrciseCatalog";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import type { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";

const schema = z.object({ cue: z.string().min(1, "Cue is required") });

export default function Cues({ exerciseType }: { exerciseType: EXERCISE_TYPE_ENUM }) {
  const { id } = useParams();
  const { control, handleSubmit, reset } = useForm({ resolver: zodResolver(schema) });
  const { data: items = [], refetch } = useGetCueByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [add] = useAddCueMutation();
  const [remove] = useDeleteCueMutation();

  const handleAdd = async (data: z.infer<typeof schema>) => {
    const res = await add({ exerciseId: Number(id), cue: data.cue });
    if (res.data) { toast.success("Cue added"); refetch(); reset(); }
    else toast.error("Failed to add cue");
  };

  return (
    <form onSubmit={handleSubmit(handleAdd)}>
      <DialogHeader className="mb-4"><DialogTitle>Edit {exerciseType}</DialogTitle></DialogHeader>
      <div className="flex items-end gap-3">
        <Field className="flex-1">
          <FieldLabel>Cue</FieldLabel>
          <FieldContent>
            <Controller name="cue" control={control} render={({ field, fieldState }) => (
              <>
                <Input {...field} type="text" placeholder="Enter cue text" />
                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </>
            )} />
          </FieldContent>
        </Field>
        <Button type="submit">Add</Button>
      </div>
      <Table className="mt-4">
        <TableHeader><TableRow><TableHead>Id</TableHead><TableHead>Cue</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
        <TableBody>{items.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.cue}</TableCell>
            <TableCell><Button variant="destructive" type="button" onClick={async () => { await remove(item.id); refetch(); }}>Delete</Button></TableCell>
          </TableRow>
        ))}</TableBody>
      </Table>
    </form>
  );
}
