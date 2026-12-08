import { DetailPage } from "@/components/layout/detail-page";

export default function NotFound() {
  return (
    <DetailPage
      label="ASEBE"
      title="Page not found."
      description="Use the portfolio navigation to find a project, article, or contact information."
      backHref="/"
      backLabel="Return to the portfolio"
    >
      {null}
    </DetailPage>
  );
}
