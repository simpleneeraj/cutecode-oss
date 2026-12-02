import { docs } from "collections/server";
import { type InferPageType, loader } from "fumadocs-core/source";

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});

export const docsImageFile = "image.png";

export function docsImagePath(page: InferPageType<typeof source>) {
  return `/og/docs/${[...page.slugs, docsImageFile].join("/")}`;
}

export function searchTitleOf(page: InferPageType<typeof source>) {
  return page.data.seoTitle ?? page.data.title;
}
