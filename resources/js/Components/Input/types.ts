import React, { ReactNode } from "react";

// Base input props
export interface BaseInputProps {
    id?: string;
    name: string;
    label?: string | ReactNode;
    error?: string;
    hint?: string | ReactNode;
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    className?: string;
    labelClassName?: string;
    inputClassName?: string;
    errorClassName?: string;
    hintClassName?: string;
    containerClassName?: string;
    onBlur?: (e: React.FocusEvent<any>) => void;
    onFocus?: (e: React.FocusEvent<any>) => void;
}

// Option interfaces
export interface SelectOption {
    description?: string | ReactNode;
    value: number | string;
    label: string;
    disabled?: boolean;
    isNew?: boolean;
}

export interface TagOption {
    value: number | string;
    label: string;
    isNew?: boolean;
}

// Text input props
export interface TextInputProps extends BaseInputProps {
    type?:
        | "text"
        | "email"
        | "password"
        | "number"
        | "tel"
        | "url"
        | "search"
        | "date"
        | "time"
        | "datetime-local";
    value?: string | number | null;
    placeholder?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    autoComplete?: string;
    min?: number | string;
    max?: number | string;
    step?: number | string;
    maxLength?: number;
    pattern?: string;
    icon?: ReactNode;
    iconPosition?: "left" | "right";
    loading?: boolean;
    clearable?: boolean;
    onClear?: () => void;
    prefix?: ReactNode;
    suffix?: ReactNode;
    showPasswordToggle?: boolean;
    size?: "sm" | "md" | "lg";
}

// Number input props
export interface NumberInputProps extends BaseInputProps {
    value?: number;
    placeholder?: string;
    onChange?: (value: number | undefined) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    min?: number;
    max?: number;
    step?: number;
    precision?: number;
    formatter?: (value: number | string) => string;
    parser?: (value: string) => number;
    controls?: boolean;
    size?: "sm" | "md" | "lg";
    prefix?: ReactNode;
    suffix?: ReactNode;
}

// Email input props
export interface EmailInputProps extends Omit<TextInputProps, "type"> {
    validateEmail?: boolean;
    suggestions?: string[];
}

// Text area props
export interface TextAreaProps extends BaseInputProps {
    value?: string | null;
    placeholder?: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
    onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    rows?: number;
    maxLength?: number;
    resizable?: boolean;
    autoResize?: boolean;
    showCounter?: boolean;
    size?: "sm" | "md" | "lg";
}

// Select input props
export interface SelectInputProps extends BaseInputProps {
    value?: number | string | null;
    onChange?: (value: number | string | null) => void;
    options?: SelectOption[];
    placeholder?: string;
    allowCreate?: boolean;
    searchable?: boolean;
    clearable?: boolean;
    loading?: boolean;
    size?: "sm" | "md" | "lg";
    validate?: (input: string) => boolean | string;
    maxOptions?: number;
    noOptionsMessage?: string;
    loadingMessage?: string;
}

// Multi select props
export interface MultiSelectProps extends BaseInputProps {
    value?: (number | string)[];
    onChange?: (values: (number | string)[]) => void;
    options?: SelectOption[];
    placeholder?: string;
    allowCreate?: boolean;
    searchable?: boolean;
    clearable?: boolean;
    loading?: boolean;
    size?: "sm" | "md" | "lg";
    maxSelections?: number;
    closeOnSelect?: boolean;
    validate?: (input: string) => boolean | string;
}

// Tag input props
export interface TagInputProps extends BaseInputProps {
    value?: (number | string)[];
    onChange?: (values: (number | string)[]) => void;
    options?: TagOption[];
    placeholder?: string;
    maxTags?: number;
    allowCreate?: boolean;
    allowDuplicates?: boolean;
    separator?: string | RegExp;
    size?: "sm" | "md" | "lg";
    variant?: "default" | "outlined";
    minLength?: number;
    maxLength?: number;
    validateTag?: (tag: string) => boolean | string;
    renderTag?: (tag: TagOption, onRemove: () => void) => ReactNode;
}

// Checkbox props
export interface CheckboxProps extends BaseInputProps {
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value?: string | number;
    indeterminate?: boolean;
    size?: "sm" | "md" | "lg";
    color?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
}

// Radio props
export interface RadioProps extends BaseInputProps {
    checked?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string | number;
    size?: "sm" | "md" | "lg";
    color?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
}

// Radio group props
export interface RadioGroupProps extends Omit<BaseInputProps, "onChange"> {
    value?: string | number;
    description?: string | ReactNode;
    onChange?: (value: string | number) => void;
    options: SelectOption[];
    direction?: "horizontal" | "vertical";
    size?: "sm" | "md" | "lg";
    color?: "primary" | "secondary" | "success" | "danger" | "warning" | "info";
}

// File input props
export interface FileInputProps extends BaseInputProps {
    id?: string;
    accept?: string;
    multiple?: boolean;
    onChange?: (files: FileList | null) => void;
    maxSize?: number; // in bytes
    maxFiles?: number;
    preview?: boolean;
    dragDrop?: boolean;
    buttonText?: string;
    dropzoneText?: string;
    loading?: boolean;
    onUploadProgress?: (progress: { percentage: number }) => void;
    previewSize?: "sm" | "md" | "lg";
    size?: "sm" | "md" | "lg";
    initialPreview?: string | string[] | null;
    onRemoveFile?: (index: number) => void;
    validateFile?: (file: File) => boolean | string;
}

// Date input props
export interface DateInputProps extends BaseInputProps {
    value?: string | Date | null;
    onChange?: (date: string | Date | null) => void;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
    placeholder?: string;
    format?: string;
    minDate?: string | Date;
    maxDate?: string | Date;
    showTime?: boolean;
    timeFormat?: "12" | "24";
    size?: "sm" | "md" | "lg";
    clearable?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
}

// Search input props
export interface SearchInputProps extends Omit<TextInputProps, "type"> {
    onSearch?: (value: string) => void;
    searchDelay?: number;
    showSearchButton?: boolean;
    clearOnSearch?: boolean;
    suggestions?: string[];
    onSuggestionSelect?: (suggestion: string) => void;
}

// Password input props
export interface PasswordInputProps extends Omit<TextInputProps, "type"> {
    showStrengthIndicator?: boolean;
    strengthRules?: {
        minLength?: number;
        requireUppercase?: boolean;
        requireLowercase?: boolean;
        requireNumbers?: boolean;
        requireSymbols?: boolean;
    };
    onStrengthChange?: (strength: number) => void;
}

export interface Option {
    value: string | number;
    label: string;
}

export interface CreatableInputProps {
    name?: string;
    label?: string;
    placeholder?: string;
    value?: string | number | null;
    onChange?: (value: string | number | null) => void;
    options?: Option[];
    error?: string;
    hint?: string;
    disabled?: boolean;
    required?: boolean;
    size?: "sm" | "md" | "lg";
    className?: string;
}


