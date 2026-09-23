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
import { useAddEquipmentMutation, useDeleteEquipmentMutation, useGetEquipmentByIdQuery } from "@/store/services/exerrciseCatalog";
import { addEquipmentReq } from "@/store/services/exerrciseCatalog/types";
import { useGetEquipmentQuery } from "@/store/services/master";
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
  equipment: z
    .string()
})

const Equipments = ({ exerciseType }: props) => {
  const { control, formState: { errors }, handleSubmit: onSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {

    }
  });
  const { id } = useParams();

  const { data: equipmentList } = useGetEquipmentQuery();
  const [addEquipment] = useAddEquipmentMutation();
  const { data: getEquipmentById, refetch: refetchEquipment } = useGetEquipmentByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [deleteMuscle] = useDeleteEquipmentMutation();
  const getEquipmentByIdData = useMemo(() => getEquipmentById ?? [], [getEquipmentById])
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    const reqData: addEquipmentReq = {
      exerciseId: Number(id),
      equipmentId: Number(data.equipment),
    }
    const addMusclesRes = await addEquipment(reqData);
    if (addMusclesRes.data) {
      toast("Equipment Added")
      refetchEquipment();
    }
    else {
      toast("error adding equipment")
    }
  }

  const handleDelete = async (id: number) => {
    const deleteRes = await deleteMuscle(id);
    if (deleteRes) {
      toast("equipment deleted")
      refetchEquipment();
    }
    if (deleteRes.error) {
      toast("error deleting equipment")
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Field>
            <FieldLabel>Select Muscle</FieldLabel>
            <Controller
              name="equipment"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(val) => field.onChange(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      display={equipmentList?.find((s) => String(s.id) == String(field.value))?.name}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {equipmentList?.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.equipment && <FieldError errors={[errors.equipment]} />}
          </Field>
        </div>
        <Button type="submit">Add</Button>
      </div>

      <div className="w-full mt-4">

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Equipment</TableHead>
              <TableHead >Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>

            {
              getEquipmentByIdData?.map((data) => {
                return <TableRow key={data.id}>
                  <TableCell>{data.id}</TableCell>
                  <TableCell>{data.equipment}</TableCell>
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

export default Equipments
