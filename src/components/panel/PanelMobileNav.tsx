import { NavLink } from 'react-router-dom'
import { MOBILE_NAV } from '@/components/panel/menu'
import { cn } from '@/lib/utils'
import { useEdition, useSection } from '@/panel/EditionContext'
import { canSee } from '@/panel/roles'

function PanelMobileNav() {
  const membership = useEdition()
  const section = useSection()
  const items = MOBILE_NAV.filter((item) =>
    canSee(membership.role, item.access),
  )

  return (
    <nav
      className={cn(
        'fixed inset-x-0 bottom-0 z-20 grid border-t border-border bg-card pt-3.5 pb-[max(14px,env(safe-area-inset-bottom))] md:hidden',
        items.length === 4 ? 'grid-cols-4' : 'grid-cols-3',
      )}
    >
      {items.map((item) => {
        const isActive = item.matches.includes(section)
        return (
          <NavLink
            key={item.label}
            to={`/organization/${membership.edition_id}/${item.path}`}
            end
            className={cn(
              'flex flex-col items-center gap-[3px] text-[10.5px] leading-[15.2px] font-medium',
              isActive ? 'text-primary' : 'text-muted-foreground',
            )}
          >
            <span
              className={cn(
                'flex h-7 w-11 items-center justify-center rounded-full',
                isActive && 'bg-sage-light/40',
              )}
            >
              <item.icon className="size-5" strokeWidth={1.75} />
            </span>
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export { PanelMobileNav }
