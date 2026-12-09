import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'gold' | 'outline' | 'outline-light' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type ButtonProps =
  | (BaseProps & { to: string; href?: never } & Omit<
        React.AnchorHTMLAttributes<HTMLAnchorElement>,
        'href'
      >)
  | (BaseProps & { href: string; to?: never; external?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | (BaseProps & { to?: never; href?: never } & ButtonHTMLAttributes<HTMLButtonElement>);

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#006400] text-white hover:bg-[#004b00] border border-[#006400] hover:border-[#004b00]',
  gold: 'bg-[#D4AF37] text-[#111111] hover:bg-[#c39e28] border border-[#D4AF37] font-semibold',
  outline:
    'bg-transparent text-[#006400] border border-[#006400] hover:bg-[#006400] hover:text-white',
  'outline-light':
    'bg-transparent text-white border border-white/70 hover:bg-white hover:text-[#006400]',
  ghost: 'bg-transparent text-[#222222] hover:bg-[#F7F9F6] border border-neutral-300',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

export function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to) {
    const { to, variant: _v, className: _c, children: _ch, ...rest } = props;
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, external, variant: _v, className: _c, children: _ch, ...rest } = props;
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, type = 'button', ...rest } =
    props as BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
