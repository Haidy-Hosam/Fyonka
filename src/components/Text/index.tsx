import React, { createElement } from 'react';
type TextVariant =
'display' |
'h1' |
'h2' |
'h3' |
'h4' |
'subtitle' |
'body' |
'body-lg' |
'caption' |
'overline';
type TextTone = 'default' | 'muted' | 'subtle' | 'primary' | 'inverse';
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: keyof JSX.IntrinsicElements;
  variant?: TextVariant;
  tone?: TextTone;
  italic?: boolean;
}
const variantStyles: Record<
  TextVariant,
  {
    className: string;
    defaultTag: keyof JSX.IntrinsicElements;
  }> =
{
  display: {
    className:
    'font-heading font-normal text-5xl md:text-6xl leading-tight tracking-tight',
    defaultTag: 'h1'
  },
  h1: {
    className:
    'font-heading font-normal text-4xl md:text-5xl leading-tight tracking-tight',
    defaultTag: 'h1'
  },
  h2: {
    className: 'font-heading font-normal text-3xl md:text-4xl leading-snug',
    defaultTag: 'h2'
  },
  h3: {
    className: 'font-heading font-medium text-2xl leading-snug',
    defaultTag: 'h3'
  },
  h4: {
    className: 'font-heading font-medium text-xl leading-snug',
    defaultTag: 'h4'
  },
  subtitle: {
    className: 'font-lora italic text-lg leading-relaxed',
    defaultTag: 'p'
  },
  'body-lg': {
    className: 'font-body text-base leading-relaxed',
    defaultTag: 'p'
  },
  body: {
    className: 'font-body text-sm leading-relaxed',
    defaultTag: 'p'
  },
  caption: {
    className: 'font-body text-xs leading-normal',
    defaultTag: 'span'
  },
  overline: {
    className: 'font-body text-xs uppercase tracking-[0.18em] font-medium',
    defaultTag: 'span'
  }
};
const toneClasses: Record<TextTone, string> = {
  default: 'text-foreground',
  muted: 'text-foreground-muted',
  subtle: 'text-foreground-subtle',
  primary: 'text-primary',
  inverse: 'text-white'
};
function Text({
  as,
  variant = 'body',
  tone = 'default',
  italic = false,
  className = '',
  children,
  ...props
}: TextProps) {
  const config = variantStyles[variant];
  const Tag = (as || config.defaultTag) as keyof JSX.IntrinsicElements;
  return createElement(
    Tag,
    {
      ...props,
      className: `${config.className} ${toneClasses[tone]} ${italic ? 'italic' : ''} ${className}`
    },
    children
  );
}
export default Text;