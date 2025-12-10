import { type Locale } from "@/i18n.config";
import { getDictionary } from "./dictionaries";
import HomePage from "./HomePage";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return <HomePage dict={dict} locale={locale as Locale} />;
}
