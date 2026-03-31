"use client";

import { useParams, notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { DetailField, DetailGrid } from "@/components/shared/detail-field";
import { ButtonLink } from "@/components/ui/button-link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DetailSkeleton } from "@/components/shared/skeletons/detail-skeleton";
import { ROUTES } from "@/lib/constants/routes";
import { Permission, UserRole } from "@/lib/constants/role-permission-constant";
import { hasPermission } from "@/lib/navigation/navigation-utils";
import { useAuth } from "@/components/providers/auth-provider";
import {
  useGetContainerByIdQuery,
  useCheckInContainerMutation,
} from "@/store/slices/containers";
import { formatDate } from "@/lib/utils/date";
import { STATUS_LABELS } from "../components/schema";
import type { ShipmentStatus } from "@/store/slices/containers/types";
import {
  CheckCircle,
  ExternalLink,
  LinkIcon,
  Loader2,
  MoreHorizontal,
  Pencil,
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useUploadManifestMutation,
  useLazyGetManifestDownloadUrlQuery,
} from "@/store/slices/manifest";
import { downloadFile } from "@/lib/utils/download";
import { ManifestCard } from "../components/manifest/manifest-card";

const STATUS_VARIANTS: Record<string, string> = {
  "IN TRANSIT": "bg-secondary/20 text-secondary-foreground",
  "CHECKED IN": "bg-primary/15 text-primary",
};

export function ContainerDetail() {
  const t = useTranslations("Pages.containersDetail");
  const params = useParams();
  const id = Number(params.id);
  const { role } = useAuth();

  const canEdit = !!role && hasPermission(role, [Permission.UPDATE_CONTAINER]);
  const canCheckIn = role === UserRole.SELLER_OWNER || role === UserRole.INTERMEDIARY;

  const { data: container, isLoading } = useGetContainerByIdQuery(id, {
    skip: !id || Number.isNaN(id),
  });
  const [checkIn, { isLoading: isCheckingIn }] = useCheckInContainerMutation();
  const [uploadManifest, { isLoading: isUploading }] = useUploadManifestMutation();
  const [getDownloadUrl, { isLoading: isDownloading }] =
    useLazyGetManifestDownloadUrlQuery();

  if (isLoading) return <DetailSkeleton />;
  if (!container) return notFound();

  const isInTransit = container.shipmentStatus === "IN TRANSIT";
  const statusLabel =
    STATUS_LABELS[container.shipmentStatus as ShipmentStatus] ?? container.shipmentStatus;

  const handleCheckIn = async () => {
    try {
      await checkIn(id).unwrap();
      toast.success(t("checkInSuccess"));
    } catch {
      toast.error(t("checkInFailed"));
    }
  };

  const handleUpload = async (file: File) => {
    try {
      await uploadManifest({ file, containerId: id }).unwrap();
      toast.success(t("manifestUploadSuccess"));
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : t("manifestUploadFailed"));
      throw err;
    }
  };

  const handleValidationError = (message: string) => {
    toast.error(message);
  };

  const handleDownload = async () => {
    try {
      const result = await getDownloadUrl(id);
      if (result.data) {
        const filename =
          container.manifestFileName ?? `manifest_container-${id}.xlsx`;
        downloadFile(result.data, filename);
      } else if (result.error) {
        toast.error(t("manifestDownloadFailed"));
      }
    } catch {
      toast.error(t("manifestDownloadFailed"));
    }
  };

  return (
    <>
      <PageHeader
        title={`Container #${container.id}`}
        description={`${container.supplierName} → ${container.sellerLocation}`}
        backHref={ROUTES.CONTAINERS.LIST}
        actions={
          <div className="flex items-center gap-2">
            {canCheckIn && isInTransit && (
              <Button size="sm" onClick={handleCheckIn} disabled={isCheckingIn}>
                {isCheckingIn ? (
                  <Loader2 className="mr-1.5 size-4 animate-spin" />
                ) : (
                  <CheckCircle className="mr-1.5 size-4" />
                )}
                {t("checkIn")}
              </Button>
            )}
            {canEdit && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="outline" size="icon" className="size-8" />
                  }
                >
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">{t("moreActions")}</span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[160px]">
                  <DropdownMenuItem
                    render={<Link href={ROUTES.CONTAINERS.UPDATE(container.id)} />}
                  >
                    <Pencil className="size-4" />
                    {t("editContainer")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("status")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge className={STATUS_VARIANTS[container.shipmentStatus] ?? "bg-muted text-muted-foreground"}>
              {statusLabel}
            </Badge>

            <DetailField label={t("shipmentDate")}>
              {formatDate(container.shipmentDate)}
            </DetailField>

            {container.commitmentId ? (
              <DetailField label={t("commitment")}>
                <ButtonLink
                  variant="link"
                  href={ROUTES.COMMITMENTS.DETAIL(container.commitmentId)}
                  className="h-auto gap-1 p-0"
                >
                  <LinkIcon className="size-3" />
                  Commitment #{container.commitmentId}
                </ButtonLink>
              </DetailField>
            ) : null}

            {container.trackingInformation ? (
              <DetailField label={t("trackingInformation")}>
                {container.trackingInformation.startsWith("http") ? (
                  <ButtonLink
                    variant="link"
                    href={container.trackingInformation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-auto gap-1 p-0 break-all"
                  >
                    <ExternalLink className="size-3 shrink-0" />
                    {container.trackingInformation}
                  </ButtonLink>
                ) : (
                  <p className="break-all text-sm">{container.trackingInformation}</p>
                )}
              </DetailField>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("details")}</CardTitle>
          </CardHeader>
          <CardContent>
            <DetailGrid>
              <DetailField label={t("supplier")}>
                {container.supplierName}
              </DetailField>
              <DetailField label={t("intermediary")}>
                {container.intermediaryName}
              </DetailField>
              <DetailField label={t("destination")}>
                {container.sellerLocation}
              </DetailField>
              {container.supplierEmail ? (
                <DetailField label={t("supplierEmail")}>
                  <p className="break-all text-sm">{container.supplierEmail}</p>
                </DetailField>
              ) : null}
            </DetailGrid>
          </CardContent>
        </Card>

        <ManifestCard
          manifestFileName={container.manifestFileName ?? null}
          onUpload={handleUpload}
          onDownload={handleDownload}
          onValidationError={handleValidationError}
          isUploading={isUploading}
          isDownloading={isDownloading}
        />
      </div>
    </>
  );
}
