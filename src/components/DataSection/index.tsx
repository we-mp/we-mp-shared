import React, { PropsWithChildren } from 'react';

function DataSection({ title, children }: PropsWithChildren<{ title?: string }>) {
  return (
    <section className="next-table-theme-2">
      <header className="next-table-wrapper-header">
        <b className="next-table-wrapper-header-title">{title}</b>
      </header>
      {children}
    </section>
  );
}

export default DataSection;
