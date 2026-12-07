import { useState, useEffect } from 'react'
import { getActiveRole, getResumeHref, type UserRole } from '@/lib/role'
import AnimatedResumeIcon from './AnimatedResumeIcon'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const HeroResumeButton = ({ className }: { className?: string }) => {
  const [role, setRole] = useState<UserRole>('ai')

  useEffect(() => {
    setRole(getActiveRole())

    const handleRoleChanged = (e: Event) => {
      const customEvent = e as CustomEvent<{ role: UserRole }>
      if (customEvent.detail?.role) {
        setRole(customEvent.detail.role)
      }
    }

    window.addEventListener('cv_role_changed', handleRoleChanged)
    return () => window.removeEventListener('cv_role_changed', handleRoleChanged)
  }, [])

  const syncHref = (e: React.SyntheticEvent<HTMLAnchorElement>) => {
    const active = getActiveRole()
    if (active !== role) {
      setRole(active)
    }
    e.currentTarget.href = getResumeHref(active)
  }

  const href = getResumeHref(role)

  return (
    <a
      href={href}
      data-resume-link="true"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={syncHref}
      onPointerDown={syncHref}
      onFocus={syncHref}
      onClick={syncHref}
      className={cn(
        buttonVariants({ variant: 'default', size: 'default' }),
        'min-h-10 h-10 rounded-full px-5 gap-2 text-sm font-semibold group transition-all duration-300 motion-reduce:transition-none',
        className
      )}
      title={role === 'pm' ? 'Download Product Manager Resume' : 'Download Resume'}
    >
      <AnimatedResumeIcon size={16} className="size-4 text-primary-foreground" />
      <span>Resume</span>
    </a>
  )
}

export default HeroResumeButton
