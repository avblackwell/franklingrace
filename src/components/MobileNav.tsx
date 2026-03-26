import { useState, useEffect } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { NAV_ITEMS, SITE } from "@/lib/constants"
import { Button } from "@/components/ui/button"

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex size-10 items-center justify-center rounded-md text-foreground/70 transition-colors hover:bg-[#f0ede8]"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto bg-white">
          <nav
            className="mx-auto max-w-7xl px-4 py-6 sm:px-6"
            aria-label="Mobile navigation"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() =>
                          setExpanded(
                            expanded === item.label ? null : item.label
                          )
                        }
                        className="flex w-full items-center justify-between rounded-md px-3 py-3 text-base font-medium text-[#2D2926]/80 transition-colors hover:bg-[#f0ede8]"
                      >
                        {item.label}
                        <ChevronDown
                          className={`size-4 transition-transform ${
                            expanded === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expanded === item.label && (
                        <ul className="ml-4 space-y-1 border-l-2 border-[#e5e0d8] pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <a
                                href={child.href}
                                className="block rounded-md px-3 py-2 text-sm text-[#2D2926]/60 transition-colors hover:bg-[#f0ede8] hover:text-[#2D2926]"
                                onClick={() => setOpen(false)}
                              >
                                {child.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="block rounded-md px-3 py-3 text-base font-medium text-[#2D2926]/80 transition-colors hover:bg-[#f0ede8]"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-[#e5e0d8] pt-6">
              <a
                href={SITE.givingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  className="w-full rounded-md bg-[#6a0041] text-white hover:bg-[#8a1862]"
                  size="lg"
                >
                  Give Online
                </Button>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
