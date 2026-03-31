"use client";

import { useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DetailField, DetailGrid } from "@/components/shared/detail-field";
import { CommitmentParties } from "@/components/shared/commitment-overview";
import { ButtonLink } from "@/components/ui/button-link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { DetailSkeleton } from "@/components/shared/skeletons/detail-skeleton";
import { ROUTES } from "@/lib/constants/routes";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { useAuth } from "@/components/providers/auth-provider";
import {
  useGetCommitmentByIdQuery,
  useDeleteCommitmentMutation,
} from "@/store/slices/commitments";
import { formatDate } from "@/lib/utils/date";
import {
  CalendarDays,
  Loader2,
  Mail,
  MoreHorizontal,
  Package,
  Pencil,
  StickyNote,
  Trash2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function CommitmentDetail() {
  const t = useTranslations("Pages.commitments");
  const td = useTranslations("Pages.commitmentDetail");
  const tc = useTranslations("Pages.commitmentsTable");
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);
  const { role } = useAuth();

  const isAdmin = role === UserRole.ADMIN || role === UserRole.SUPER_ADMIN;

  const { data: commitment, isLoading } = useGetCommitmentByIdQuery(id, {
    skip: !id || Number.isNaN(id),
  });
  const [deleteCommitment, { isLoading: isDeleting }] = useDeleteCommitmentMutation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  if (isLoading) return <DetailSkeleton />;
  if (!commitment) return notFound();

  const handleDelete = async () => {
    try {
      const result = await deleteCommitment(id).unwrap();
      if (result.succeeded) {
        toast.success(t("deletedSuccess"));
        router.push(ROUTES.COMMITMENTS.LIST);
      } else {
        toast.error(result.messages?.[0] ?? t("deleteFailed"));
      }
    } catch {}
  };

  return (
    <>
      <PageHeader
        title={`Commitment #${commitment.id}`}
        description={`${commitment.supplierName} → ${commitment.sellerLocation}`}
        backHref={ROUTES.COMMITMENTS.LIST}
        actions={
          isAdmin ? (
            <div className="flex items-center gap-2">
              <ButtonLink
                variant="outline"
                size="sm"
                href={ROUTES.COMMITMENTS.UPDATE(commitment.id)}
              >
                <Pencil className="mr-1.5 size-4" />
                {td("edit")}
              </ButtonLink>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="icon" className="size-8" />
                  }
                >
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">{td("moreActions")}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[160px]">
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => setDeleteDialogOpen(true)}
                  >
                    <Trash2 className="size-4" />
                    {td("delete")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : null
        }
      />

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>{td("overview")}</CardTitle>
              <Badge variant="secondary" className="text-xs tabular-nums">
                <Package className="mr-1 size-3" />
                {commitment.noOfContainers} container
                {commitment.noOfContainers !== 1 ? "s" : ""}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <CommitmentParties commitment={commitment} />
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{td("details")}</CardTitle>
            </CardHeader>
            <CardContent>
              <DetailGrid className="sm:grid-cols-1 gap-4">
                <DetailField label={td("startDate")}>
                  <div className="flex items-center gap-1.5">
                    <CalendarDays className="size-3.5 text-muted-foreground" />
                    {formatDate(commitment.startDate)}
                  </div>
                </DetailField>

                <DetailField label={td("containers")}>
                  <div className="flex items-center gap-1.5">
                    <Package className="size-3.5 text-muted-foreground" />
                    <Badge variant="outline" className="tabular-nums">
                      {commitment.noOfContainers}
                    </Badge>
                  </div>
                </DetailField>

                {commitment.supplierEmail ? (
                  <DetailField label={td("supplierEmail")}>
                    <div className="flex items-center gap-1.5">
                      <Mail className="size-3.5 text-muted-foreground" />
                      <p className="break-all text-sm">{commitment.supplierEmail}</p>
                    </div>
                  </DetailField>
                ) : null}
              </DetailGrid>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{td("notes")}</CardTitle>
            </CardHeader>
            <CardContent>
              {commitment.notes ? (
                <div className="flex items-start gap-2">
                  <StickyNote className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {commitment.notes}
                  </p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No notes added for this commitment.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{tc("deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{tc("deleteConfirmation")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>{tc("cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {tc("deleting")}
                </>
              ) : (
                tc("confirm")
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
