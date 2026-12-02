import { siteLinks } from "./constants";
import { siteHeaderStyles } from "./style";

const githubStars = {
  repositoryApi: siteLinks.github.replace("https://github.com/", "https://api.github.com/repos/"),
  revalidateSeconds: 3600,
  markPath:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
};

const compactCount = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function readStarCount(repository: unknown) {
  const isObject = typeof repository === "object" && repository !== null;
  if (!isObject || !("stargazers_count" in repository)) {
    return undefined;
  }
  const count = repository.stargazers_count;
  const isStarred = typeof count === "number" && count > 0;
  return isStarred ? count : undefined;
}

async function fetchStarCount() {
  try {
    const response = await fetch(githubStars.repositoryApi, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: githubStars.revalidateSeconds },
    });
    if (!response.ok) {
      return undefined;
    }
    return readStarCount(await response.json());
  } catch {
    return undefined;
  }
}

const styles = siteHeaderStyles();

export async function GithubLink() {
  const stars = await fetchStarCount();
  const hasStars = stars !== undefined;
  const label = hasStars ? `GitHub, ${stars} stars` : "GitHub";

  return (
    <a aria-label={label} className={styles.github()} href={siteLinks.github}>
      <svg aria-hidden="true" className={styles.githubMark()} fill="currentColor" viewBox="0 0 24 24">
        <path d={githubStars.markPath} />
      </svg>
      {hasStars ? <span className={styles.githubStars()}>{compactCount.format(stars).toLowerCase()}</span> : null}
    </a>
  );
}
