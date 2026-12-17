import { LegalPage, legalMetadata } from "@/components/LegalPage";

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => legalMetadata("privacy", (await params).lang);

export default async function Page({ params }: Props) {
  return <LegalPage kind="privacy" lang={(await params).lang} />;
}
