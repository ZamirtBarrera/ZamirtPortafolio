/** Tipo de mockup en CSS que se muestra cuando el proyecto no tiene captura real. */
export type ProjectPreviewVariant = 'chat' | 'dashboard';

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  /** Captura real del proyecto. Si existe, tiene prioridad sobre `previewVariant`. */
  imageUrl?: string;
  imageAlt?: string;
  /** Mockup dibujado en CSS, usado mientras no haya `imageUrl`. */
  previewVariant?: ProjectPreviewVariant;
  repoUrl?: string;
  demoUrl?: string;
}
