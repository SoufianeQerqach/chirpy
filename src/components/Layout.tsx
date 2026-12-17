import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      <div className="layout__header">{header}</div>
      <div className={sidebar ? "layout__body" : "layout__body layout__body--no-sidebar"}>
        <main className="layout__main">{children}</main>
        {sidebar && <aside className="layout__sidebar">{sidebar}</aside>}
      </div>
    </div>
  );
}
