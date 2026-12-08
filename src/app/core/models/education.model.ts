/** Tipo de formación; decide el icono que se muestra (título universitario o diplomado). */
export type EducationKind = 'degree' | 'diploma';

export interface Education {
  kind: EducationKind;
  title: string;
  detail: string;
}
