// Server-side helpers for /publish: a light password gate plus the two
// GitHub calls the page needs (what's waiting on the `content` branch,
// whether publishing is paused, and "publish now", which runs
// .github/workflows/publish-content.yml).
//
// Needs two Netlify environment variables (the page explains what's
// missing if either is unset):
//   PUBLISH_PASSWORD       shared password for editors
//   GITHUB_PUBLISH_TOKEN   fine-grained token for this repo only, with
//                          Actions: read and write, Contents: read
import type { AstroCookies } from 'astro';

const REPO = 'biomedit26/biomedit-com';
const WORKFLOW = 'publish-content.yml';
const COOKIE = 'be_publish';
const TOKEN = 'ok-v1'; // change to sign everyone out
export const QUIET_HOURS = 2; // keep in step with the workflow's QUIET_HOURS
const PAUSE_FILE = 'src/content/publishing/settings.json'; // keep in step with the workflow's PAUSE_FILE

const env = (name: string): string | undefined =>
  (typeof process !== 'undefined' ? process.env[name] : undefined) ?? (import.meta.env[name] as string | undefined);

export const missingSetup = (): string[] =>
  ['PUBLISH_PASSWORD', 'GITHUB_PUBLISH_TOKEN'].filter((name) => !env(name));

export const hasAccess = (cookies: AstroCookies) => cookies.get(COOKIE)?.value === TOKEN;

export function tryUnlock(cookies: AstroCookies, attempt: string, secure: boolean): boolean {
  const password = env('PUBLISH_PASSWORD');
  if (!password || attempt.trim().toLowerCase() !== password.trim().toLowerCase()) return false;
  cookies.set(COOKIE, TOKEN, { path: '/', httpOnly: true, sameSite: 'lax', secure, maxAge: 60 * 60 * 24 * 90 });
  return true;
}

async function github(path: string, init: RequestInit = {}) {
  return fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${env('GITHUB_PUBLISH_TOKEN')}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'biomedit-publish',
      ...init.headers,
    },
  });
}

export interface Waiting {
  edits: { message: string; author: string; date: Date }[];
  lastSave: Date | null;
}

/** Edits saved on `content` that aren't live yet (merge commits from site updates excluded). */
export async function getWaiting(): Promise<Waiting> {
  const res = await github('/compare/main...content');
  if (!res.ok) throw new Error(`GitHub compare failed (${res.status})`);
  const data = await res.json();
  const edits = (data.commits ?? [])
    .filter((c: any) => (c.parents ?? []).length === 1)
    .map((c: any) => ({
      message: String(c.commit.message).split('\n')[0],
      // Keystatic Cloud commits as its bot and credits the editor in a
      // Co-authored-by trailer; show the editor.
      author:
        String(c.commit.message).match(/^Co-authored-by:\s*([^<\n]+?)\s*</im)?.[1] ?? c.commit.author?.name ?? 'Unknown',
      date: new Date(c.commit.author?.date ?? c.commit.committer?.date),
    }));
  const lastSave = edits.length ? new Date(Math.max(...edits.map((e: any) => e.date.getTime()))) : null;
  return { edits, lastSave };
}

export interface Pause {
  /** The "Pause publishing" switch is on: nothing goes live until it's switched off. */
  paused: boolean;
  /** The author's note on why, if they left one. */
  note: string;
  /** When and by whom the switch was last saved. */
  since: Date | null;
  by: string | null;
}

/** The "Pause publishing" switch, as saved on `content` (Publishing in the CMS). */
export async function getPause(): Promise<Pause> {
  const off: Pause = { paused: false, note: '', since: null, by: null };
  const res = await github(`/contents/${PAUSE_FILE}?ref=content`, { headers: { Accept: 'application/vnd.github.raw+json' } });
  if (res.status === 404) return off; // never saved: not paused
  if (!res.ok) throw new Error(`GitHub contents failed (${res.status})`);
  const settings = JSON.parse(await res.text());
  if (settings?.paused !== true) return off;
  const commitsRes = await github(`/commits?sha=content&path=${encodeURIComponent(PAUSE_FILE)}&per_page=1`);
  const last = commitsRes.ok ? (await commitsRes.json())[0] : undefined;
  return {
    paused: true,
    note: typeof settings.note === 'string' ? settings.note.trim() : '',
    since: last ? new Date(last.commit.author?.date ?? last.commit.committer?.date) : null,
    by: last ? (String(last.commit.message).match(/^Co-authored-by:\s*([^<\n]+?)\s*</im)?.[1] ?? last.commit.author?.name ?? null) : null,
  };
}

export interface RunStatus {
  /** A publish check is queued or running right now. */
  running: boolean;
  /** The most recent finished check failed (e.g. the site didn't build). */
  failedUrl: string | null;
  /** When edits last went live. */
  lastPublished: Date | null;
}

export async function getRunStatus(): Promise<RunStatus> {
  const [runsRes, commitsRes] = await Promise.all([
    github(`/actions/workflows/${WORKFLOW}/runs?per_page=10`),
    github('/commits?sha=main&per_page=30'),
  ]);
  // Push-triggered runs only sync main into content; ignore them here.
  const runs = runsRes.ok ? ((await runsRes.json()).workflow_runs ?? []).filter((r: any) => r.event !== 'push') : [];
  const lastDone = runs.find((r: any) => r.status === 'completed');
  const commits = commitsRes.ok ? await commitsRes.json() : [];
  const published = commits.find((c: any) => String(c.commit?.message).startsWith('Publish content'));
  return {
    running: runs.some((r: any) => r.status !== 'completed'),
    failedUrl: lastDone?.conclusion === 'failure' ? lastDone.html_url : null,
    lastPublished: published ? new Date(published.commit.committer.date) : null,
  };
}

export async function publishNow(): Promise<boolean> {
  const res = await github(`/actions/workflows/${WORKFLOW}/dispatches`, {
    method: 'POST',
    body: JSON.stringify({ ref: 'main', inputs: { now: true } }),
  });
  return res.status === 204;
}
