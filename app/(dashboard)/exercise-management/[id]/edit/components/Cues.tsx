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

const schema = z.object({
  instructionEn: z.string().min(1, "Required"),
  instructionNp: z.string().min(1, "Required"),
  commonMistakesEn: z.string().min(1, "Required"),
  commonMistakesNp: z.string().min(1, "Required"),
});

export default function Cues({ exerciseType }: { exerciseType: EXERCISE_TYPE_ENUM }) {
  const { id } = useParams();
  const { control, handleSubmit, reset } = useForm({ resolver: zodResolver(schema) });
  const { data: items = [], refetch } = useGetCueByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [add] = useAddCueMutation();
  const [remove] = useDeleteCueMutation();

  const handleAdd = async (data: z.infer<typeof schema>) => {
    const res = await add({
      exerciseId: Number(id),
      instructionEn: data.instructionEn,
      instructionNp: data.instructionNp,
      commonMistakesEn: data.commonMistakesEn,
      commonMistakesNp: data.commonMistakesNp,
    });
    if (res.data) { toast.success("Cue added"); refetch(); reset(); }
    else toast.error("Failed to add cue");
  };

  return (
    <form onSubmit={handleSubmit(handleAdd)}>
      <DialogHeader className="mb-4"><DialogTitle>Edit {exerciseType}</DialogTitle></DialogHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {([
          { name: "instructionEn", label: "Instruction (EN)" },
          { name: "instructionNp", label: "Instruction (NP)" },
          { name: "commonMistakesEn", label: "Common Mistakes (EN)" },
          { name: "commonMistakesNp", label: "Common Mistakes (NP)" },
        ] as const).map(({ name, label }) => (
          <Field key={name}>
            <FieldLabel>{label}</FieldLabel>
            <FieldContent>
              <Controller name={name} control={control} render={({ field, fieldState }) => (
                <>
                  <Input {...field} type="text" placeholder={label} />
                  {fieldState.error && <FieldError errors={[fieldState.error]} />}
                </>
              )} />
            </FieldContent>
          </Field>
        ))}
      </div>

      <Button type="submit" className="mt-4">Add</Button>

      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead>Id</TableHead>
            <TableHead>Instruction EN</TableHead>
            <TableHead>Instruction NP</TableHead>
            <TableHead>Mistakes EN</TableHead>
            <TableHead>Mistakes NP</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{items.map(item => (
          <TableRow key={item.id}>
            <TableCell>{item.id}</TableCell>
            <TableCell>{item.instructionEn}</TableCell>
            <TableCell>{item.instructionNp}</TableCell>
            <TableCell>{item.commonMistakesEn}</TableCell>
            <TableCell>{item.commonMistakesNp}</TableCell>
            <TableCell>
              <Button variant="destructive" type="button" onClick={async () => { await remove(item.id); refetch(); }}>
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}</TableBody>
      </Table>
    </form>
  );
}
