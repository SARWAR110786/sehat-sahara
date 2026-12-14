import { getTranslations } from "next-intl/server";

export type StatusKind = "live" | "planned" | "demo" | "pilot";
export default async function Status({ kind }: { kind: StatusKind }) {
  const t = await getTranslations("status");
  const cls = kind === "live" ? "tag-live" : kind === "demo" ? "tag-demo" : "tag-planned";
  return <span className={`tag ${cls}`}>{t(kind)}</span>;
}
