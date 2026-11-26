const API_URL = 'https://api.github.com/repos';

export interface RepositoryStats {
    version: string | undefined;
    commitCount: number | undefined;
}

export function parseLastPage(linkHeader: string | null): number | undefined {
    const lastPage = linkHeader?.match(/[?&]page=(\d+)[^>]*>;\s*rel="last"/)?.[1];

    return lastPage === undefined ? undefined : Number(lastPage);
}

// The build must not fail when GitHub is unreachable or rate limited; the page omits the numbers.
async function requestRepository(path: string): Promise<Response | undefined> {
    const token = process.env['GITHUB_TOKEN'];

    try {
        const response = await fetch(`${API_URL}/${path}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        return response.ok ? response : undefined;
    } catch {
        return undefined;
    }
}

async function findLatestVersion(repository: string): Promise<string | undefined> {
    const response = await requestRepository(`${repository}/releases/latest`);
    const release = (await response?.json()) as { tag_name?: string } | undefined;

    return release?.tag_name;
}

async function findCommitCount(repository: string): Promise<number | undefined> {
    const response = await requestRepository(`${repository}/commits?per_page=1`);

    return parseLastPage(response?.headers.get('link') ?? null);
}

export async function findRepositoryStats(repository: string): Promise<RepositoryStats> {
    const [version, commitCount] = await Promise.all([
        findLatestVersion(repository),
        findCommitCount(repository),
    ]);

    return { version, commitCount };
}
