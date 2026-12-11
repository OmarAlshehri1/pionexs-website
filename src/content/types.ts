import type { Locale, ReviewStatus } from '@/config/locales';

export interface SourcedContent<T> {
  readonly locale: Locale;
  readonly status: ReviewStatus;
  readonly source: `https://pionexs.com/${string}`;
  readonly additionalSources?: readonly `https://pionexs.com/${string}`[];
  readonly productionConfirmationRequired: boolean;
  readonly value: T;
}

export interface PracticeArea {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly servicesTitle: string;
  readonly services: readonly string[];
  readonly reviewNote?: string;
}

export interface PageSection {
  readonly id: string;
  readonly label: string;
  readonly surface?: 'forest' | 'paper' | 'sand';
}

export interface HomeCopy {
  readonly hero: string;
  readonly about: string;
  readonly values: readonly string[];
  readonly whyChoose: string;
  readonly closing: string;
  readonly process: readonly { readonly title: string; readonly description: string }[];
}

export function defineSections<T extends readonly PageSection[]>(sections: T): T {
  const ids = new Set<string>();
  for (const { id, label } of sections) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || !label.trim() || ids.has(id)) {
      throw new Error('Section definitions need unique stable IDs and nonempty labels.');
    }
    ids.add(id);
  }
  return sections;
}
