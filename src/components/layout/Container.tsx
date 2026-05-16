import { cn } from '@/lib/utils';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';

export type ContainerSize = 'prose' | 'content' | 'wide' | 'full';

const sizeClass: Record<ContainerSize, string> = {
  prose: 'max-w-3xl',
  content: 'max-w-[1440px]',
  wide: 'max-w-[1680px]',
  full: '',
};

type ContainerProps = {
  as?: ElementType;
  size?: ContainerSize;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>;

export function Container({
  as: Component = 'div',
  size = 'content',
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto w-full px-6 sm:px-8 lg:px-12', sizeClass[size], className)}
      {...rest}
    >
      {children}
    </Component>
  );
}
