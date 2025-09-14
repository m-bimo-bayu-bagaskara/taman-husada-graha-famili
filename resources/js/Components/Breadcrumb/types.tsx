export interface BreadcrumbItemProps {
    label: string;
    href?: string;
    isLast?: boolean;
}

export interface BreadcrumbProps {
    items: BreadcrumbItemProps[];
}
