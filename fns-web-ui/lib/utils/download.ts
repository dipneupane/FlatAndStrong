function sanitizeFilename(name: string): string {
  const base = name.replace(/^.*[/\\]/, "");
  return base.replace(/[\x00-\x1f\x80-\x9f/\\:*?"<>|]/g, "_").trim() || "download";
}

export function downloadFile(url: string, filename: string): void {
  const safeName = sanitizeFilename(filename);
  const a = document.createElement("a");
  a.href = url;
  a.download = safeName;
  a.rel = "noopener noreferrer";
  a.target = "_blank";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
