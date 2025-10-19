export const allKeys = {
  leads: 'leads',
  opportunities: 'opportunities',
} as const;

export const leadsKeys = {
  all: ['leads'] as const,
  lists: () => [...leadsKeys.all, 'list'] as const,
  list: (filters: string) => [...leadsKeys.lists(), { filters }] as const,
  infinite: (filters: string) => [...leadsKeys.all, 'infinite', { filters }] as const,
  details: () => [...leadsKeys.all, 'detail'] as const,
  detail: (id: string) => [...leadsKeys.details(), id] as const,
};

export const opportunitiesKeys = {
  all: ['opportunities'] as const,
  lists: () => [...opportunitiesKeys.all, 'list'] as const,
  list: (filters: string) => [...opportunitiesKeys.lists(), { filters }] as const,
  infinite: (filters: string) => [...opportunitiesKeys.all, 'infinite', { filters }] as const,
  details: () => [...opportunitiesKeys.all, 'detail'] as const,
  detail: (id: string) => [...opportunitiesKeys.details(), id] as const,
};
