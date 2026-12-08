export interface ApprovedImage {
  /** Public path of an owner-approved, local image. */
  readonly src: `/images/${string}` | `/projects/${string}` | `/certificates/${string}` | `/studio/${string}`;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export const professionalPortrait: ApprovedImage | null = {
  src: "/images/profile.webp",
  alt: "Portrait of Emmanuel Asebe Favour",
  width: 1152,
  height: 1536,
};
