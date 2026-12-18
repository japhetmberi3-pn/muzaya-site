"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm, ProjectForm } from "./forms";
import { budgets, delays, projectTypes } from "@/lib/site";

export function ProjectFormEntry() {
  const type = useSearchParams().get("type") ?? undefined;
  return <ProjectForm types={projectTypes} budgets={budgets} delays={delays} defaultType={type} />;
}

export function ContactFormEntry() {
  const objet = useSearchParams().get("objet");
  const kind = objet === "partenariat" || objet === "commercial" ? objet : "contact";
  return <ContactForm defaultKind={kind} key={kind} />;
}
