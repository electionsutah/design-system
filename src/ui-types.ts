/** Presentation contracts; applications resolve records and build destinations. */
export type NavigationItem = { label: string; href: string; current?: boolean };
export type Sort = { key: string; direction: 'asc' | 'desc' };
export type FilterSelection = Partial<Record<string, string[]>>;
export type FilterFacet = { key: string; label: string; schemaField?: string; values: { value: string; count: number; selected: boolean }[] };
