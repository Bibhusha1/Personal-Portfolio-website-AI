import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  asChild?: false;
};

type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
  asChild: true;
  href: string;
};

const styles = {
  primary:
    "bg-gradient-to-r from-brand-blue via-brand-violet to-brand-cyan text-white shadow-glow hover:-translate-y-0.5 hover:shadow-premium",
  secondary:
    "border border-slate-200 bg-white text-slate-950 shadow-sm hover:-translate-y-0.5 hover:border-brand-blue/40 hover:text-brand-blue dark:border-white/10 dark:bg-slate-900 dark:text-white",
  ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
};

export function Button(props: ButtonProps | LinkButtonProps) {
  const className = cn(
    "focus-ring inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300",
    styles[props.variant ?? "primary"],
    props.className
  );

  if ("asChild" in props && props.asChild) {
    const { asChild, variant, className: _className, ...rest } = props;
    return <Link className={className} {...rest} />;
  }

  const { variant, className: _className, ...buttonProps } = props;
  return <button className={className} {...buttonProps} />;
}
