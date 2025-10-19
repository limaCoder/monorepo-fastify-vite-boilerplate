const ViewsMode = {
  CARDS: 'cards',
  TABLE: 'table',
} as const;

type ViewsModeType = (typeof ViewsMode)[keyof typeof ViewsMode];

export { ViewsMode, type ViewsModeType };
