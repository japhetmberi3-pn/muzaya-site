import { requireUser } from "@/lib/auth";
import { readDb } from "@/lib/db";
import { Card, F, Flash, PageTitle, Submit, inputCls } from "@/components/admin/ui";
import { saveTexts } from "../../actions";
import type { Texts } from "@/lib/types";

export const metadata = { title: "Textes des pages" };

const fields: { key: keyof Texts; label: string; page: string; rows: number }[] = [
  { key: "heroTitle", label: "Titre principal (hero)", page: "Accueil", rows: 2 },
  { key: "heroTagline", label: "Accroche sous le titre (hero)", page: "Accueil", rows: 2 },
  { key: "aboutShort", label: "Présentation courte", page: "Accueil / À propos", rows: 4 },
  { key: "partnershipText", label: "Texte partenariats", page: "Accueil / À propos", rows: 3 },
  { key: "history", label: "Historique", page: "À propos", rows: 5 },
  { key: "vision", label: "Vision", page: "À propos", rows: 3 },
  { key: "mission", label: "Mission", page: "À propos", rows: 3 },
  { key: "commitment", label: "Engagement pour le numérique africain", page: "À propos", rows: 4 },
];

export default async function TextsPage({ searchParams }: PageProps<"/admin/textes">) {
  await requireUser("texts");
  const sp = await searchParams;
  const { texts } = await readDb();
  return (
    <>
      <Flash ok={sp.ok} />
      <PageTitle title="Textes des pages" text="Modifiez les textes institutionnels sans toucher au code." />
      <form action={saveTexts}>
        <Card className="space-y-6">
          {fields.map((f) => (
            <F key={f.key} label={`${f.label} — ${f.page}`}>
              <textarea name={f.key} rows={f.rows} defaultValue={texts[f.key]} className={inputCls} />
            </F>
          ))}
          <Submit />
        </Card>
      </form>
    </>
  );
}
