import type { ApprovedImage } from "@/content/media";

type StudioMedium =
  | { readonly kind: "image"; readonly image: ApprovedImage }
  | {
      readonly kind: "video";
      readonly src: `/studio/${string}`;
      readonly captions: `/studio/${string}.vtt`;
      readonly captionLanguage: string;
      readonly captionLabel: string;
      readonly poster?: ApprovedImage["src"];
    };

export interface CreativeProject {
  readonly id: string;
  readonly title: string;
  readonly discipline: "Video production" | "Video editing" | "Digital storytelling" | "Content creation" | "AI-assisted creative workflows";
  readonly description: string;
  readonly media?: StudioMedium;
  readonly externalUrl?: `https://${string}`;
}

export const creativeProjects: readonly CreativeProject[] = [];
