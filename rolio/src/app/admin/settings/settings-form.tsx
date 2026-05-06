"use client";

import { useActionState } from "react";
import { saveSettings } from "@/lib/actions/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type ConfigData = {
  id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  accentColor: string;
  contactEmail: string;
  footerText: string;
  projectsIntro: string;
  socialLinks: string;
} | null;

export function SettingsForm({ config }: { config: ConfigData }) {
  const router = useRouter();

  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      await saveSettings(formData);
      toast.success("Settings saved");
      router.refresh();
    },
    null
  );

  return (
    <form action={formAction} className="space-y-8 max-w-2xl">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">General</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Site Name</Label>
            <Input
              id="name"
              name="name"
              defaultValue={config?.name ?? "Portfolio"}
              placeholder="My Portfolio"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Tagline / Title</Label>
            <Input
              id="title"
              name="title"
              defaultValue={config?.title ?? "Designer & Developer"}
              placeholder="Designer & Developer"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tagline">Tagline</Label>
          <Input
            id="tagline"
            name="tagline"
            defaultValue={config?.tagline ?? ""}
            placeholder="A short tagline for your site"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            name="bio"
            defaultValue={config?.bio ?? ""}
            rows={4}
            placeholder="Tell visitors about yourself..."
          />
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Branding</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="avatarUrl">Avatar URL</Label>
            <Input
              id="avatarUrl"
              name="avatarUrl"
              defaultValue={config?.avatarUrl ?? ""}
              placeholder="https://example.com/avatar.jpg"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="accentColor">Accent Color</Label>
            <div className="flex gap-2">
              <Input
                id="accentColor"
                name="accentColor"
                type="color"
                defaultValue={config?.accentColor ?? "#b84a3b"}
                className="w-16 p-1"
              />
              <Input
                name="accentColorText"
                defaultValue={config?.accentColor ?? "#b84a3b"}
                placeholder="#b84a3b"
                onChange={(e) => {
                  const colorInput = document.getElementById(
                    "accentColor"
                  ) as HTMLInputElement;
                  if (colorInput) colorInput.value = e.target.value;
                }}
                className="flex-1"
              />
            </div>
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Contact & Footer</h2>
        <div className="space-y-2">
          <Label htmlFor="contactEmail">Contact Email</Label>
          <Input
            id="contactEmail"
            name="contactEmail"
            type="email"
            defaultValue={config?.contactEmail ?? ""}
            placeholder="hello@example.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="footerText">Footer Text</Label>
          <Input
            id="footerText"
            name="footerText"
            defaultValue={config?.footerText ?? ""}
            placeholder="© 2024 My Portfolio"
          />
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Projects Section</h2>
        <div className="space-y-2">
          <Label htmlFor="projectsIntro">Projects Intro Text</Label>
          <Textarea
            id="projectsIntro"
            name="projectsIntro"
            defaultValue={
              config?.projectsIntro ??
              "A curated selection of design and development work."
            }
            rows={3}
            placeholder="Intro text for the projects section..."
          />
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Social Links (JSON)</h2>
        <div className="space-y-2">
          <Label htmlFor="socialLinks">Social Links</Label>
          <Textarea
            id="socialLinks"
            name="socialLinks"
            defaultValue={config?.socialLinks ?? "[]"}
            rows={4}
            placeholder='[{"platform": "github", "url": "https://github.com/..."}]'
            className="font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">
            JSON array of objects with platform and url fields
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </form>
  );
}
