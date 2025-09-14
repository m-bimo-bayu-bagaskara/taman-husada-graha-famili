import { ReactNode, ButtonHTMLAttributes } from "react";

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "ghost"
    | "outline"
    | "link";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

export type ButtonShape = "rounded" | "pill" | "square";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    shape?: ButtonShape;
    loading?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    loadingText?: string;
    href?: string;
    target?: "_blank" | "_self" | "_parent" | "_top";
    external?: boolean;
    gradient?: boolean;
    shadow?: boolean;
    ripple?: boolean;
    animateOnHover?: boolean;
    className?: string;
    containerClassName?: string;
    iconClassName?: string;
    as?: "button" | "a" | "div";
    badge?: ReactNode;
    badgePosition?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
    tooltip?: string;
    tooltipPosition?: "top" | "bottom" | "left" | "right";
}

export interface IconButtonProps
    extends Omit<ButtonProps, "children" | "leftIcon" | "rightIcon"> {
    icon: ReactNode;
    "aria-label": string;
}

export interface ButtonGroupProps {
    children: ReactNode;
    orientation?: "horizontal" | "vertical";
    size?: ButtonSize;
    variant?: ButtonVariant;
    spacing?: "none" | "sm" | "md" | "lg";
    className?: string;
    attached?: boolean;
}

export interface FloatingActionButtonProps
    extends Omit<ButtonProps, "variant" | "shape"> {
    position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
    offset?: {
        x?: number;
        y?: number;
    };
    backdrop?: boolean;
}
