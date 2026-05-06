"use client";

import { useTransition } from "react";
import { deleteMedia } from "@/lib/actions/media";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  createdAt: Date;
};

export function MediaGrid({ items }: { items: MediaItem[] }) {
  const router = useRouter();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyUrl = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success("URL copied to clipboard");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Failed to copy URL");
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
        <p className="text-muted-foreground">No media uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {items.map((item) => (
        <Card key={item.id} className="group overflow-hidden">
          <CardContent className="p-0">
            <div className="relative aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.filename}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => copyUrl(item.url, item.id)}
                  title="Copy URL"
                >
                  {copiedId === item.id ? (
                    <Check className="size-4" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </Button>
                <DeleteMediaButton id={item.id} />
              </div>
            </div>
            <div className="truncate px-2 py-1.5 text-xs text-muted-foreground">
              {item.filename}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DeleteMediaButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    startTransition(async () => {
      await deleteMedia(id);
      toast.success("Media deleted");
      router.refresh();
    });
  };

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" size="icon" title="Delete"><Trash2 className="size-4" /></Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete media?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. The file will be permanently removed.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => {
              const closeBtn = document.querySelector(
                '[data-state="open"] [data-slot="dialog-close"]'
              ) as HTMLElement;
              closeBtn?.click();
            }}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            disabled={pending}
            onClick={handleDelete}
          >
            {pending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
