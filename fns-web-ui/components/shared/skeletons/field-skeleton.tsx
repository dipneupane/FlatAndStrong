import { Skeleton } from "@/components/ui/skeleton";
import { Field } from "@/components/ui/field";

export function FieldSkeleton() {
  return (
    <Field>
      <Skeleton className="h-4 w-24 mb-2" />
      <Skeleton className="h-9 w-full rounded-md" />
    </Field>
  );
}
