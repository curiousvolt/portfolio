import AnimatedResumeIcon from './AnimatedResumeIcon'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const HeroResumeButton = ({ className }: { className?: string }) => (
  <a
    href="/resume"
    data-resume-link="true"
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      buttonVariants({ variant: 'default', size: 'default' }),
      'min-h-10 h-10 rounded-full px-5 gap-2 text-sm font-semibold group transition-all duration-300 motion-reduce:transition-none',
      className
    )}
    title="Download Resume"
  >
    <AnimatedResumeIcon size={16} className="size-4 text-primary-foreground" />
    <span>Resume</span>
  </a>
)

export default HeroResumeButton
