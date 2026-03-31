"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  CloudUpload,
  Download,
  FileType,
  Info,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  MANIFEST_ALLOWED_EXTENSIONS,
  isManifestFileValid,
} from "../schema";

export interface ManifestCardProps {
  manifestFileName: string | null;
  onUpload: (file: File) => Promise<void>;
  onDownload: () => Promise<void>;
  onValidationError?: (message: string) => void;
  isUploading: boolean;
  isDownloading: boolean;
}

export function ManifestCard({
  manifestFileName,
  onUpload,
  onDownload,
  onValidationError,
  isUploading,
  isDownloading,
}: ManifestCardProps) {
  const t = useTranslations("Pages.containersDetail");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragCounterRef = useRef(0);

  const processFile = async (file: File) => {
    const { valid, error } = isManifestFileValid(file);
    if (!valid) {
      onValidationError?.(error ?? "Invalid file");
      return;
    }
    await onUpload(file);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
    e.target.value = "";
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    dragCounterRef.current = 0;
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = () => {
    dragCounterRef.current += 1;
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    dragCounterRef.current -= 1;
    if (dragCounterRef.current === 0) setIsDragging(false);
  };

  const dropzoneCn = cn(
    "flex w-full min-h-[140px] cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border p-6 transition-colors",
    "bg-muted/30 hover:bg-muted/50",
    "focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
    isDragging && "border-primary/40 bg-primary/5",
    isUploading && "pointer-events-none opacity-70"
  );

  return (
    <Card className="md:col-span-2 overflow-hidden border-border">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-1.5">
          <CardTitle className="text-base font-medium">{t("manifest")}</CardTitle>
          <Tooltip>
            <TooltipTrigger
              render={
                <span className="inline-flex cursor-help rounded p-0.5 text-muted-foreground hover:text-foreground" />
              }
            >
              <Info className="size-3.5" strokeWidth={1.5} aria-hidden />
            </TooltipTrigger>
            <TooltipContent>{t("manifestFormatHint")}</TooltipContent>
          </Tooltip>
        </div>
      </CardHeader>
      <CardContent>
        <Input
          ref={fileInputRef}
          id="manifest-file-input"
          type="file"
          accept={MANIFEST_ALLOWED_EXTENSIONS}
          className="sr-only"
          aria-hidden
          onChange={handleFileChange}
        />
        {manifestFileName ? (
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <FileType className="size-5" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground" title={manifestFileName}>
                  {manifestFileName}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="h-8 gap-1.5"
              >
                {isUploading ? (
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={1.5} />
                ) : (
                  <RefreshCw className="size-3.5" strokeWidth={1.5} />
                )}
                {t("replaceManifest")}
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={onDownload}
                disabled={isDownloading}
                className="h-8 gap-1.5"
              >
                {isDownloading ? (
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={1.5} />
                ) : (
                  <Download className="size-3.5" strokeWidth={1.5} />
                )}
                {t("downloadManifest")}
              </Button>
            </div>
          </div>
        ) : (
          <Label
            htmlFor="manifest-file-input"
            className={dropzoneCn}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            aria-disabled={isUploading}
          >
            {isUploading ? (
              <div className="flex size-12 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <Loader2 className="size-6 animate-spin" strokeWidth={1.5} />
              </div>
            ) : (
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-md transition-colors",
                  isDragging ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                )}
              >
                <CloudUpload className="size-6" strokeWidth={1.5} />
              </div>
            )}
            <div className="space-y-0.5 text-center">
              <p className="text-sm font-medium text-foreground">
                {isUploading ? t("manifestUploading") : t("uploadManifest")}
              </p>
              <p className="text-xs text-muted-foreground">
                {isUploading ? t("manifestPleaseWait") : t("manifestDropHint")}
              </p>
            </div>
          </Label>
        )}
      </CardContent>
    </Card>
  );
}
