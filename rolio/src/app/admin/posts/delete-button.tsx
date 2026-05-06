"use client";

import { useTransition } from "react";
import { deletePost } from "@/lib/actions/posts";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";

export function DeletePostButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      await deletePost(id);
      toast.success("Post deleted");
    });
  };

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="ghost" size="sm"><Trash2 className="size-4" /><span className="sr-only">Delete</span></Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete post?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. The post and all its content will be
            permanently removed.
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
