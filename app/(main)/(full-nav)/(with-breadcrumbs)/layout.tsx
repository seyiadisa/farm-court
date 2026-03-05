import {
  Breadcrumbs,
  type BreadcrumbItem,
} from '@/components/layout/breadcrumbs';

export interface WithBreadcrumbsLayoutProps {
  children: React.ReactNode;
  /**
   * Pass breadcrumbs via a parallel slot or use the auto-generated
   * path-based breadcrumbs by omitting this prop.
   */
  breadcrumbs?: BreadcrumbItem[];
}

export default function WithBreadcrumbsLayout({
  children,
}: WithBreadcrumbsLayoutProps) {
  return (
    <>
      <Breadcrumbs />
      {children}
    </>
  );
}
