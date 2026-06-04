import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAddMediaMutation, useDeleteMediaMutation, useListMediaByIdQuery } from "@/store/services/exerrciseCatalog";
import { zodResolver } from "@hookform/resolvers/zod";

const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/api$/, "");
const mediaUrl = (url: string) =>
  url.startsWith("http") ? url : `${API_ORIGIN}/${url.replace(/^\//, "")}`;
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";
import { MediasUpload } from "./MediasUpload";

type props = {
  exerciseType: EXERCISE_TYPE_ENUM
}

const formSchema = z.object({
  medias: z.instanceof(File)
})

const Medias = ({ exerciseType }: props) => {
  const { control, formState: { errors }, handleSubmit: onSubmit, reset } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medias: undefined as unknown as File
    }
  });
  const { id } = useParams();

  const [addMedia, { isLoading }] = useAddMediaMutation();
  const { data: getMediaListById, refetch } = useListMediaByIdQuery(Number(id), { refetchOnMountOrArgChange: true });
  const [deleteMedia] = useDeleteMediaMutation();
  const getMediaListByIdData = useMemo(() => getMediaListById ?? [], [getMediaListById]);

  const handleSubmit = async (data: z.infer<typeof formSchema>) => {
    const reqData = new FormData();
    reqData.append("exerciseId", String(id));
    reqData.append("file", data.medias);
    const addMediaRes = await addMedia(reqData);
    if (addMediaRes.data) {
      toast("Media Added");
      reset();
      refetch();
    } else {
      toast("error adding Media");
    }
  }

  const handleDelete = async (mediaId: number) => {
    const deleteMediaRes = await deleteMedia(mediaId);
    if (deleteMediaRes.data) {
      toast("Media deleted");
      refetch();
    }
    if (deleteMediaRes.error) {
      toast("error deleting Media");
    }
  }

  return (
    <form id="create-muscle-form" onSubmit={onSubmit(handleSubmit)}>
      <DialogHeader className="mb-4">
        <DialogTitle className="">Edit {exerciseType}</DialogTitle>
      </DialogHeader>

      <div className="flex items-end gap-3">
        <div className="flex-1">
          <Controller
            control={control}
            name="medias"
            render={({ field }) => (
              <MediasUpload
                value={field.value ?? null}
                onChange={field.onChange}
                disabled={isLoading}
                onValidationError={(msg) => toast.error(msg)}
                error={errors.medias?.message}
              />
            )}
          />
        </div>
        <Button type="submit" disabled={isLoading} className="mb-1">Add</Button>
      </div>

      <div className="w-full mt-4">
        {getMediaListByIdData.map((group) => (
          <div key={group.mediaType} className="mb-4">
            <p className="text-sm font-semibold capitalize mb-2">{group.mediaType}</p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Id</TableHead>
                  <TableHead>Preview</TableHead>
                  <TableHead>URL</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {group.medias.map((media) => (
                  <TableRow key={media.id}>
                    <TableCell>{media.id}</TableCell>
                    <TableCell>
                      {group.mediaType.toLowerCase().includes("video") ? (
                        <video src={mediaUrl(media.url)} className="h-12 w-20 rounded object-cover" controls={false} muted />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={mediaUrl(media.url)} alt={`media-${media.id}`} width={80} height={48} className="h-12 w-20 rounded object-cover" />
                      )}
                    </TableCell>
                    <TableCell>
                      <a href={mediaUrl(media.url)} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-500 underline truncate max-w-50 block">
                        {media.url}
                      </a>
                    </TableCell>
                    <TableCell>
                      <Button variant="destructive" type="button" onClick={() => handleDelete(media.id)}>
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ))}
      </div>
    </form>
  )
}

export default Medias
