import * as React from 'react';

type AnchorProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

export default function Link({ href, children, ...props }: AnchorProps) {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
