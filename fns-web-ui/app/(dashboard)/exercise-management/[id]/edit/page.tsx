"use client";

import { FormPageLayout } from "@/components/shared/form-page-layout";
import { ROUTES } from "@/lib/constants/routes";

import ExerciseUpdateForm from "./components/ExerciseUpdateForm";

export default function EditContainerPage() {
  return (
    <FormPageLayout title={"update"} backHref={ROUTES.EXERCISE_MANAGEMENT.LIST}>
      <ExerciseUpdateForm/>
    </FormPageLayout>
  );
}
