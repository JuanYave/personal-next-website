import type { ReactNode } from "react";

export type ContentCollection = "case-studies" | "notes";

export type ContentFrontmatter = {
  title: string;
  summary: string;
  publishedAt?: string;
  timelineMonth?: string;
  monthPart?: "early" | "mid" | "late";
  researchPeriod?: string;
  language: "en" | "es";
  tags: string[];
  featured: boolean;
  slug: string;
};

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type ContentEntry = ContentFrontmatter & {
  collection: ContentCollection;
  readingTime: number;
};

export type ContentDetail = ContentEntry & {
  body: ReactNode;
  toc: TocItem[];
};
