import { Link } from "react-router";
import type { ComponentProps, ReactNode } from "react";

interface RouterLinkProps extends ComponentProps<"a"> {
  children: ReactNode;
  href: string;
}

export function RouterLink({
  children,
  href,
  ...nativeProps
}: RouterLinkProps) {
  return (
    <Link to={href} {...nativeProps}>
      {children}
    </Link>
  );
}
