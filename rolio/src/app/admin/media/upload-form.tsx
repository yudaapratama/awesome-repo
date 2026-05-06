"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function UploadForm() {
  const [uploading, setUploading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("file") as File;

    if (!file || file.size === 0) {
      toast.error("Please select a file");
      return;
    }

    setUploading(true);
    try {
      const res = await fetch("/api/media", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Upload failed");
      }

      toast.success("File uploaded");
      formRef.current?.reset();
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="flex items-end gap-4 rounded-lg border p-4"
    >
      <div className="flex-1 space-y-2">
        <Label htmlFor="file">Choose an image</Label>
        <Input
          id="file"
          name="file"
          type="file"
          accept="image/*"
          required
          disabled={uploading}
        />
      </div>
      <Button type="submit" disabled={uploading}>
        <Upload className="mr-1 size-4" />
        {uploading ? "Uploading..." : "Upload"}
      </Button>
    </form>
  );
}
