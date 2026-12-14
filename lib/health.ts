/**
 * Asks each live project's address whether it is up. Checking starts with the
 * first request after a restart and then repeats on a timer, for as long as the
 * server runs. Results are kept in memory only.
 */

export type Health = {
  ok: boolean;
  /** Seconds since it last answered, or null if it has not since the restart. */
  answeredAgo: number | null;
};

const EVERY = 5 * 60_000;
const TIMEOUT = 8_000;
/** One lost request is not an outage. */
const FAILURES_FOR_DOWN = 2;

type Probe = { failures: number; answeredAt: number | null };

const records = new Map<string, Probe>();
let firstRound: Promise<unknown> | null = null;

async function check(url: string) {
  const record = records.get(url) ?? { failures: 0, answeredAt: null };
  records.set(url, record);
  try {
    const response = await fetch(url, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(TIMEOUT) });
    // A refusal such as 403 or 405 still means the site is up.
    if (response.status >= 500) throw new Error(`status ${response.status}`);
    record.failures = 0;
    record.answeredAt = Date.now();
  } catch {
    record.failures += 1;
  }
}

export async function health(urls: string[]): Promise<Record<string, Health>> {
  if (!firstRound) {
    const round = () => Promise.all(urls.map(check));
    firstRound = round();
    setInterval(round, EVERY).unref();
  }
  await firstRound;

  return Object.fromEntries(
    urls.map((url) => {
      const record = records.get(url);
      const answeredAt = record?.answeredAt ?? null;
      return [
        url,
        {
          ok: (record?.failures ?? 0) < FAILURES_FOR_DOWN,
          answeredAgo: answeredAt === null ? null : Math.round((Date.now() - answeredAt) / 1000),
        },
      ];
    }),
  );
}
