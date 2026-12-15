import { SITE } from "@/content/site";

export default function KindBadge({ kind }: { kind: string }) {
  const k = SITE.roleKinds[kind];
  return <span className={`kind kind-${kind}`}>{k ? k.label : kind}</span>;
}
