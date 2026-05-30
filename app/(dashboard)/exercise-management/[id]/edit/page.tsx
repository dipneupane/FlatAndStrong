"use client";

import { FormPageLayout } from "@/components/shared/form-page-layout";
import { ROUTES } from "@/lib/constants/routes";
import { useGetBasicInformationQuery } from "@/store/services/exerrciseCatalog";
import { useParams } from "next/navigation";
import ExerciseUpdateForm from "./components/ExerciseUpdateForm";

export default function EditContainerPage() {
  const { id } = useParams<{ id: string }>();
  const { data: exercise } = useGetBasicInformationQuery(Number(id));

  return (
    <FormPageLayout
      title={exercise?.displayName ?? "Edit Exercise"}
      backHref={ROUTES.EXERCISE_MANAGEMENT.LIST}
    >
      <ExerciseUpdateForm />
    </FormPageLayout>
  );
}
