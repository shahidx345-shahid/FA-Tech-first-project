'use client'

import * as React from 'react'
import * as MenubarPrimitive from '@radix-ui/react-menubar'
import ReactDOM from 'react-dom'
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        'bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs',
        className,
      )}
      {...props}
    />
  )
}

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />
}

function MenubarPortal({ children }: { children?: React.ReactNode }) {
  // Custom portal: append menu root to document.body to avoid being inside
  // any transformed/overflow-hidden ancestor that could clip the menu.
  const mountRef = React.useRef<HTMLDivElement | null>(null)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
  const el = document.createElement('div')
  el.setAttribute('data-slot', 'menubar-portal')
  // Ensure the portal container is a top-level fixed layer that does not
  // create stacking contexts or clip its children. pointer-events:none so
  // it doesn't block underlying content; the menu content itself will be
  // pointer-events:auto.
  el.style.position = 'fixed'
  el.style.top = '0'
  el.style.left = '0'
  el.style.width = '100%'
  el.style.height = '100%'
  el.style.zIndex = '2147483647'
  el.style.pointerEvents = 'none'
  mountRef.current = el
  document.body.appendChild(el)
    setMounted(true)

    // Strong runtime fix: force Leaflet panes to sit under UI by
    // setting their inline z-index to 0. Also observe DOM mutations
    // to catch panes created after Leaflet initialization.
    const selector = [
      '.leaflet-container',
      '.leaflet-pane',
      '.leaflet-map-pane',
      '.leaflet-overlay-pane',
      '.leaflet-shadow-pane',
      '.leaflet-marker-pane',
      '.leaflet-tooltip-pane',
      '.leaflet-popup-pane',
    ].join(',')

    function lowerLeafletPanes(root: Document | Element = document) {
      const nodes = Array.from(root.querySelectorAll(selector)) as Element[]
      nodes.forEach((n) => {
        try {
          n.style.setProperty('z-index', '0', 'important')
        } catch (e) {
          // ignore
        }
      })
    }

    // Initial attempt
    lowerLeafletPanes()

    // Watch for future additions or style changes (Leaflet may add panes or
    // update inline styles after init). Observe both childList and style
    // attribute changes and re-apply our overrides.
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return
            if (node.matches && node.matches(selector)) {
              try {
                node.style.setProperty('z-index', '0', 'important')
              } catch (e) {
                // ignore
              }
            }
            // also check descendants
            lowerLeafletPanes(node)
          })
        }

        if (m.type === 'attributes' && m.target instanceof Element) {
          const t = m.target as Element
          if (t.matches && t.matches(selector)) {
            try {
              t.style.setProperty('z-index', '0', 'important')
            } catch (e) {
              // ignore
            }
          }
        }
      }
    })

    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] })

    // Also observe the portal container itself: when Radix mounts the Content
    // into it, force inline !important overrides on the menu content so no
    // other styles can hide it.
    const portalObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return
            // apply overrides directly to any menubar content nodes
            const applyTo = (el: Element) => {
              try {
                el.style.setProperty('position', 'fixed', 'important')
                el.style.setProperty('z-index', '2147483647', 'important')
                el.style.setProperty('pointer-events', 'auto', 'important')
                el.style.setProperty('max-height', 'calc(100vh - 2rem)', 'important')
                el.style.setProperty('overflow-y', 'auto', 'important')
              } catch (e) {
                // ignore
              }
            }

            if (node.matches && (node.matches('[data-slot="menubar-content"]') || node.matches('[data-slot="menubar-sub-content"]'))) {
              applyTo(node)
            }

            // descendants
            node.querySelectorAll && node.querySelectorAll('[data-slot="menubar-content"], [data-slot="menubar-sub-content"]')?.forEach(applyTo)
          })
        }
      }
    })

    if (mountRef.current) {
      portalObserver.observe(mountRef.current, { childList: true, subtree: true })
    }

    // As a last resort, periodically re-run the lowering for a short time to
    // catch any late inline style updates Leaflet may apply.
    let runs = 0
    const interval = setInterval(() => {
      lowerLeafletPanes()
      runs += 1
      if (runs > 10) clearInterval(interval)
    }, 500)

    return () => {
      observer.disconnect()
      portalObserver.disconnect()
      clearInterval(interval)
      if (mountRef.current) document.body.removeChild(mountRef.current)
    }
  }, [])

  if (!mounted || !mountRef.current) return null

  // The portal container has pointer-events:none to avoid blocking the page;
  // Radix Content will be rendered inside it and we ensure Content uses
  // pointer-events:auto so it receives interactions.
  return ReactDOM.createPortal(children, mountRef.current)
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return (
    <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
  )
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-hidden select-none',
        className,
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  style,
  align = 'start',
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content> & {
  style?: React.CSSProperties
}) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        // force fixed positioning and high z-index so the menu is visible over the map
        // limit height to viewport and allow vertical scrolling to avoid clipping
        // ensure the content itself receives pointer events (portal wrapper is pointer-events:none)
        style={{
          ...(style as React.CSSProperties),
          position: 'fixed',
          zIndex: 2147483647,
          pointerEvents: 'auto',
          maxHeight: 'calc(100vh - 2rem)',
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}
        className={cn(
          'bg-blue-900 text-white ring-2 ring-blue-600 data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-[2147483647] min-w-[12rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border border-blue-800 p-1 shadow-lg',
          className,
        )}
        {...props}
      />
    </MenubarPortal>
  )
}

function MenubarItem({
  className,
  inset,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset}
      className={cn(
        'px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className,
      )}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}
function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        'focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[inset]:pl-8',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto h-4 w-4 hidden sm:inline" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({
  className,
  style,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent> & {
  style?: React.CSSProperties
}) {
  return (
    <MenubarPrimitive.SubContent
      data-slot="menubar-sub-content"
      // fixed + z-index + bounded height to avoid clipping under map
      style={{
        ...(style as React.CSSProperties),
        position: 'fixed',
        zIndex: 2147483647,
        pointerEvents: 'auto',
        maxHeight: 'calc(100vh - 2rem)',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
      }}
      className={cn(
        'bg-blue-900 text-white data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-[2147483647] min-w-[8rem] origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-md border border-blue-800 p-1 shadow-lg',
        className,
      )}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
}
