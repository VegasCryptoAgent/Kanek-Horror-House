import React from 'react';

interface SectionContainerProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function SectionContainer({
  id,
  className = '',
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

interface SectionLabelProps {
  index?: string;
  children: React.ReactNode;
}

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="text-xs tracking-widest text-gold uppercase">
      {index ? <span className="mr-3 text-muted">{index}</span> : null}
      {children}
    </p>
  );
}
