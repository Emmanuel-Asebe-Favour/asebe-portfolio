import type { ApprovedImage } from "@/content/media";

export interface Credential {
  readonly id: string;
  readonly kind: "Certification" | "Achievement";
  readonly title: string;
  readonly issuer: string;
  readonly issuedOn?: string;
  readonly credentialId?: string;
  readonly verificationUrl?: `https://${string}`;
  readonly image?: ApprovedImage;
}

// Record only owner-approved credentials after checking the public evidence.
export const credentials: readonly Credential[] = [];
