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

import { useAddContraindicationMutation, useDeleteContraindicationMutation, useGetContraindicationByIdQuery } from "@/store/services/exerrciseCatalog";
import { addContraindicationReq } from "@/store/services/exerrciseCatalog/types";
import { useGetInjuryQuery } from "@/store/services/master";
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
  contraindication: z
    .string()
})

const Contraindication = ({ exerciseType }: props) => {
  const { control, formState: { errors }, handleSubmit: onSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {

    }
  });
  const { id } = useParams();

  const { data: contraindicationList } = useGetInjuryQuery();
  const [addcontraindication] = useAddContraindicationMutation();
  const { data: getcontraindicationById, refetch: refetchcontraindication } = useGetContraindicationByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [deleteContraindication] = useDeleteContraindicationMutation();
  const getcontraindicationByIdData = useMemo(() => getcontraindicationById ?? [], [getcontraindicationById])
  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    const reqData: addContraindicationReq = {
      exerciseId: Number(id),
      injuryId: Number(data.contraindication),
    }
    const addContraindicationRes = await addcontraindication(reqData);
    if (addContraindicationRes.data) {
      toast("contraindication Added")
      refetchcontraindication();
    }
    else {
      toast("error adding contraindication")
    }
  }

  const handleDelete = async (id: number) => {
    const deleteRes = await deleteContraindication(id);
    if (deleteRes) {
      toast("contraindication deleted")
      refetchcontraindication();
    }
    if (deleteRes.error) {
      toast("error deleting contraindication")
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
            <FieldLabel>Select Injury</FieldLabel>
            <Controller
              name="contraindication"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(val) => field.onChange(val)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue
                      display={contraindicationList?.find((s) => String(s.id) == String(field.value))?.name}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {contraindicationList?.map((s) => (
                      <SelectItem key={s.id} value={String(s.id)}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.contraindication && <FieldError errors={[errors.contraindication]} />}
          </Field>
        </div>
        <Button type="submit">Add</Button>
      </div>

      <div className="w-full mt-4">

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Id</TableHead>
              <TableHead>Injury Name</TableHead>
              <TableHead >Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>

            {
              getcontraindicationByIdData?.map((data) => {
                return <TableRow key={data.id}>
                  <TableCell>{data.id}</TableCell>
                  <TableCell>{data.injury}</TableCell>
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

export default Contraindication
