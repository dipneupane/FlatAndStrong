
"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CloudUpload, FileType, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

const MEDIA_ACCEPT = "image/*,image/gif,video/*";
const MEDIA_MAX_BYTES = 500 * 1024 * 1024; // 500 MB

function isMediaFileValid(file: File): { valid: boolean; error?: string } {
  const type = file.type;
  const isImage = type.startsWith("image/");
  const isVideo = type.startsWith("video/");
  if (!isImage && !isVideo) {
    return { valid: false, error: "Invalid file type. Allowed: images, GIFs, and videos." };
  }
  if (file.size > MEDIA_MAX_BYTES) {
    return { valid: false, error: "File size exceeds 500 MB limit." };
  }
  return { valid: true };
}

 interface mediaProps {
  value: File | null;
  onChange: (file: File | null) => void;
  disabled?: boolean;
  onValidationError?: (message: string) => void;
  error?: string;
  existingFileName?: string;
}

export function MediasUpload({
  value,
  onChange,
  disabled = false,
  onValidationError,
  error,
  existingFileName,
}: mediaProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragCounterRef = useRef(0);

  const processFile = (file: File | null) => {
    if (!file) {
      onChange(null);
      return;
    }
    const { valid, error: err } = isMediaFileValid(file);
    if (!valid) {
      onValidationError?.(err ?? "Invalid file");
      return;
    }
    onChange(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFile(e.target.files?.[0] ?? null);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    dragCounterRef.current = 0;
    setIsDragging(false);
    processFile(e.dataTransfer.files?.[0] ?? null);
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
    "flex w-full min-h-[100px] cursor-pointer flex-row items-center gap-4 rounded-lg border border-dashed border-border p-5 transition-colors",
    "bg-muted/30 hover:bg-muted/50",
    "focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
    isDragging && "border-primary/40 bg-primary/5",
    disabled && "pointer-events-none opacity-60"
  );

  return (
    <Field className="col-span-full">
      <div className="mb-2 flex items-center gap-1.5">
        <FieldLabel htmlFor="medias-create-file-input" className="text-sm font-medium">
          Upload Media
        </FieldLabel>
        <Tooltip>
          <TooltipTrigger
            render={
              <span className="inline-flex cursor-help rounded p-0.5 text-muted-foreground hover:text-foreground" />
            }
          >
            <Info className="size-3.5" strokeWidth={1.5} aria-hidden />
          </TooltipTrigger>
          <TooltipContent>Add Images,gif,videos</TooltipContent>
        </Tooltip>
      </div>
      <Input
        ref={inputRef}
        id="medias-create-file-input"
        type="file"
        accept={MEDIA_ACCEPT}
        className="sr-only"
        aria-hidden
        onChange={handleChange}
      />
      {value ? (
        <div className="flex items-center gap-4 rounded-lg border border-border bg-muted/20 px-4 py-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <FileType className="size-5" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground" title={value.name}>
              {value.name}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {(value.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onChange(null)}
              disabled={disabled}
              className="size-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              aria-label={"removeFile"}
            >
              <X className="size-4" strokeWidth={1.5} />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => inputRef.current?.click()}
              disabled={disabled}
              className="h-8"
            >
              change
            </Button>
          </div>
        </div>
      ) : (
        <Label
          htmlFor="medias-create-file-input"
          className={dropzoneCn}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          aria-disabled={disabled}
        >
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-md transition-colors",
              isDragging ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            )}
          >
            <CloudUpload className="size-5" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground">Upload</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {existingFileName
                ? `${"currentFile"}: ${existingFileName}`
                : "add images,gifs and videos"}
            </p>
          </div>
        </Label>
      )}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
