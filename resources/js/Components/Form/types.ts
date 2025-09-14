import { HTMLMotionProps } from "framer-motion";
import { FormEvent, ReactNode } from "react";

// Form group props
export interface FormGroupProps {
    children: ReactNode;
    label?: string | ReactNode;
    htmlFor?: string;
    error?: string;
    hint?: string | ReactNode;
    required?: boolean;
    className?: string;
    labelClassName?: string;
    errorClassName?: string;
    hintClassName?: string;
}

// Form props
export interface FormProps extends Omit<HTMLMotionProps<"form">, "onSubmit"> {
    onSubmit: (e: FormEvent) => void;
    disabled?: boolean;
    loading?: boolean;
    className?: string;
    children?: ReactNode;
    encType?: string;
}

// Form section props
export interface FormSectionProps {
    title?: string;
    description?: string;
    className?: string;
    children?: ReactNode;
    collapsible?: boolean;
    defaultOpen?: boolean;
    variant?:
        | "default"
        | "outlined"
        | "filled"
        | "elevated"
        | "success"
        | "warning"
        | "error"
        | "info";
    status?: "success" | "warning" | "error" | "info";
    icon?: ReactNode;
    badge?: string | ReactNode;
    actions?: ReactNode;
    required?: boolean;
    disabled?: boolean;
    loading?: boolean;
    size?: "sm" | "md" | "lg";
    headerClassName?: string;
    contentClassName?: string;
    showDivider?: boolean;
}
