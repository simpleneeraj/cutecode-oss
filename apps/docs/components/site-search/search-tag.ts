export enum SearchTag {
  Components = "components",
  Calendar = "calendar",
  Guides = "guides",
}

export const searchTagLabels: Record<SearchTag, string> = {
  [SearchTag.Components]: "Components",
  [SearchTag.Calendar]: "Calendar",
  [SearchTag.Guides]: "Guides",
};

export const searchTagOrder = [SearchTag.Guides, SearchTag.Components, SearchTag.Calendar];

export type SearchPage = {
  url: string;
  title: string;
  description: string;
  tag: SearchTag;
};

export const searchPagesApi = "/api/search/pages";
