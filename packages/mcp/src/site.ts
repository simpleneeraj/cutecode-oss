export type Fetcher = (url: string) => Promise<Response>;

export type Site = {
  baseUrl: string;
  fetch: Fetcher;
};

export const siteDefaults = {
  baseUrl: "https://cuteui.dev",
  environmentKey: "CUTEUI_URL",
  localExample: "http://localhost:4100",
};

export function createSite(environment: Record<string, string | undefined>, fetcher: Fetcher): Site {
  const configured = environment[siteDefaults.environmentKey]?.trim();
  return { baseUrl: configured || siteDefaults.baseUrl, fetch: fetcher };
}

export function siteUrl(site: Site, pathOrUrl: string) {
  const { pathname } = new URL(pathOrUrl, site.baseUrl);
  return new URL(pathname, site.baseUrl).toString();
}

async function request(site: Site, pathOrUrl: string) {
  const url = siteUrl(site, pathOrUrl);
  const response = await site.fetch(url).catch(() => {
    throw new Error(
      `Could not reach ${site.baseUrl}. Check that the site is up, or set ${siteDefaults.environmentKey} to another base URL, such as ${siteDefaults.localExample}.`,
    );
  });
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}. Check the name, or try again later.`);
  }
  return response;
}

export async function fetchText(site: Site, pathOrUrl: string) {
  const response = await request(site, pathOrUrl);
  return response.text();
}

export async function fetchJson(site: Site, pathOrUrl: string): Promise<unknown> {
  const response = await request(site, pathOrUrl);
  return response.json().catch(() => {
    throw new Error(`${siteUrl(site, pathOrUrl)} did not return valid JSON.`);
  });
}
