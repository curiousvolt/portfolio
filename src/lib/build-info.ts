import { execSync } from 'node:child_process'

function resolveSha(): string | null {
  const env = process.env
  const fromEnv =
    env.VERCEL_GIT_COMMIT_SHA || env.CF_PAGES_COMMIT_SHA || env.COMMIT_REF || env.GITHUB_SHA
  if (fromEnv && /^[0-9a-f]{7,40}$/i.test(fromEnv.trim())) return fromEnv.trim()
  try {
    const out = execSync('git rev-parse HEAD', {
      timeout: 2000,
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
    }).trim()
    return /^[0-9a-f]{7,40}$/i.test(out) ? out : null
  } catch {
    return null
  }
}

// Evaluated once per module load (build / dev server start), never per page.
const sha = resolveSha()

export const buildInfo = {
  sha,
  shortSha: sha ? sha.slice(0, 7) : null,
  date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
}
