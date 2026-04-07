"use client";

import { ContainerForm } from "@/app/(dashboard)/containers/components/schema";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { NoContent } from "@/components/shared/no-content";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { ROUTES } from "@/lib/constants/routes";
import { useGetContainerByIdQuery, useUpdateContainerMutation } from "@/store/slices/containers";

import { useParams, useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { toContainerUpdateRequest } from "../../components/schema";
import ExerciseUpdateForm from "./components/ExerciseUpdateForm";
import { Package } from "lucide-react";



export default function EditContainerPage() {
  const params = useParams();
  // const router = useRouter();
  // const [isPending, startTransition] = useTransition();
  // const id = Number(params.id);

  // const { data: container, isLoading } = useGetContainerByIdQuery(id, {
  //   skip: !id || Number.isNaN(id),
  // });
  // const [updateContainer, { isLoading: isUpdating }] =
  //   useUpdateContainerMutation();

  // const handleUpdate = async (data: ContainerForm): Promise<void> => {
  //   try {
  //     const result = await updateContainer({
  //       request: toContainerUpdateRequest(id, data),
  //       manifestFile: data.manifestFile ?? undefined,
  //     }).unwrap();

  //     if (!result.succeeded) {
  //       toast.error(result.messages?.[0] );
  //       return;
  //     }

  //     toast.success("updateSuccess");
  //     startTransition(() => router.push(ROUTES.CONTAINERS.LIST));
  //   } catch {
  //     toast.error("updateFailed");
  //   }
  // };

  // if (isLoading) return <FormSkeleton />;
  // if (!container)
    // return (
    //   <NoContent
    //     icon={Package}
    //     title={"notFoundTitle"}
    //     description={"notFoundDescription"}
    //   />
    // );

  return (
    <FormPageLayout title={"update"} backHref={ROUTES.EXERCISE_MANAGEMENT.LIST}>
      {/* <ContainerEditForm
        key={container.id}
        initialData={container}
        onUpdate={handleUpdate}
        isUpdating={isUpdating || isPending}
      /> */}
      <ExerciseUpdateForm/>
    </FormPageLayout>
  );
}
