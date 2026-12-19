// FORK: version comparison for the fork's builds -- see FORK.md, "Version card"
import coerce from 'semver/functions/coerce'
import semverGte from 'semver/functions/gte'

/**
 * Whether `current` is at least `latest`, comparing release numbers only.
 *
 * A fork build is versioned `<upstream tag>-fork.<n>` (`fork-image.yml`), which semver reads as a
 * prerelease and so ranks BELOW the upstream release it was built from: `3.10.2-fork.1` <
 * `3.10.2`. Compared as-is, every fork build would report an update to the very release it already
 * contains. Upstream only ever names a stable release as the latest, so dropping the suffix from
 * both sides loses nothing.
 */
export function isVersionAtLeast(current, latest) {
  const a = coerce(current)
  const b = coerce(latest)
  if (!a || !b) {
    return semverGte(current, latest)
  }
  return semverGte(a, b)
}
