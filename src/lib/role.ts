/**
 * Client-side role management for CuriousVolt.
 * Roles: 'ai' (AI Engineer, default) and 'pm' (Product Manager).
 * Reads from URL ?role=ai / ?role=pm and sessionStorage. A legacy ?role=pe falls back to 'ai'.
 * Clean: does NOT pollute localStorage across browser restarts/normal browsing.
 */

export type UserRole = 'ai' | 'pm'

export const ROLE_STORAGE_KEY = 'cv_active_role'

export const DEFAULT_ROLE: UserRole = 'ai'

export const ROLE_ORDER: UserRole[] = ['ai', 'pm']

export const ROLE_LABELS: Record<UserRole, string> = {
  ai: 'AI Engineer',
  pm: 'Product Manager',
}

/** AI Engineer uses the engineering resume; PM has its own. */
export function getResumeHref(role: UserRole): string {
  return role === 'pm' ? '/resumepm' : '/resume'
}

export function nextRole(role: UserRole): UserRole {
  return ROLE_ORDER[(ROLE_ORDER.indexOf(role) + 1) % ROLE_ORDER.length]
}

function isRole(value: unknown): value is UserRole {
  return value === 'ai' || value === 'pm'
}

export function getActiveRole(): UserRole {
  if (typeof window === 'undefined') return DEFAULT_ROLE

  try {
    // Clear legacy localStorage to prevent sticky roles during normal browsing
    if (localStorage.getItem(ROLE_STORAGE_KEY)) {
      localStorage.removeItem(ROLE_STORAGE_KEY)
    }

    const params = new URLSearchParams(window.location.search)
    const roleParam = params.get('role')?.toLowerCase()

    if (isRole(roleParam)) {
      if (roleParam === DEFAULT_ROLE) {
        sessionStorage.removeItem(ROLE_STORAGE_KEY)
      } else {
        sessionStorage.setItem(ROLE_STORAGE_KEY, roleParam)
      }
      return roleParam
    }

    const stored = sessionStorage.getItem(ROLE_STORAGE_KEY)
    if (isRole(stored)) return stored
  } catch (e) {
    // ignore storage access issues
  }

  return DEFAULT_ROLE
}

export function setActiveRole(role: UserRole) {
  if (typeof window === 'undefined') return
  try {
    if (role === DEFAULT_ROLE) {
      sessionStorage.removeItem(ROLE_STORAGE_KEY)
    } else {
      sessionStorage.setItem(ROLE_STORAGE_KEY, role)
    }
    if (typeof history !== 'undefined' && history.replaceState) {
      const url = new URL(window.location.href)
      if (role === DEFAULT_ROLE) {
        url.searchParams.delete('role')
      } else {
        url.searchParams.set('role', role)
      }
      history.replaceState(null, '', url.toString())
    }
    window.dispatchEvent(new CustomEvent('cv_role_changed', { detail: { role } }))
  } catch (e) {
    // ignore
  }
}
