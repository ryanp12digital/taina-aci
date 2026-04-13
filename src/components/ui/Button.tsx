import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

type Variant = "primary" | "secondary";

type Base = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonProps = Base &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AnchorProps = Base &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const cls = `ta-btn ta-btn--${variant} ${className}`.trim();

  if ("href" in rest && rest.href) {
    const { href, ...aRest } = rest;
    return (
      <a className={cls} href={href} {...aRest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
