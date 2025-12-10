import { type Locale } from "@/i18n.config";
import { getDictionary } from "../dictionaries";
import GuidePage from "./GuidePage";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return <GuidePage dict={dict} locale={locale as Locale} />;
}
