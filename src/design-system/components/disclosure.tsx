import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

import { cn } from "../cn";
import { ICON_STROKE } from "./icon";

/** A titled row that opens in place, for detail most people don't need every time. */
export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="flex min-h-7 w-full press-soft items-center justify-between gap-2 text-left text-lg font-medium text-ink"
        >
          {title}
          <ChevronDown
            aria-hidden
            size={20}
            strokeWidth={ICON_STROKE}
            className={cn(
              "shrink-0 text-ink-subtle transition-transform duration-(--duration-glide) ease-(--ease-glide)",
              open && "rotate-180",
            )}
          />
        </button>
      </h2>
      <div
        id={id}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-(--duration-glide) ease-(--ease-glide)",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-3 text-base text-ink-muted">{children}</div>
        </div>
      </div>
    </div>
  );
}
