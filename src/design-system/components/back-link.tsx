import type { ComponentPropsWithRef } from "react";
import { Link, useNavigate } from "react-router";

/**
 * A link to the screen above this one. If the student came from inside the app
 * it goes back instead, so a list keeps its place, search and filters.
 */
export function BackLink({
  to,
  motion = "back",
  ...props
}: Omit<ComponentPropsWithRef<"a">, "href" | "onClick"> & {
  to: string;
  motion?: "back" | "close";
}) {
  const navigate = useNavigate();
  return (
    <Link
      to={to}
      data-nav={motion}
      viewTransition
      onClick={(event) => {
        const state = window.history.state as { idx?: number } | null;
        if ((state?.idx ?? 0) > 0) {
          event.preventDefault();
          void navigate(-1);
        }
      }}
      {...props}
    />
  );
}
