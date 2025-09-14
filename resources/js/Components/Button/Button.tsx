import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ExternalLink } from "lucide-react";
import { ButtonProps } from "./types";

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = "primary",
            size = "md",
            shape = "rounded",
            loading = false,
            disabled = false,
            fullWidth = false,
            leftIcon,
            rightIcon,
            loadingText,
            href,
            target = "_self",
            external = false,
            gradient = false,
            shadow = true,
            ripple = true,
            animateOnHover = true,
            className = "",
            containerClassName = "",
            iconClassName = "",
            as = "button",
            badge,
            badgePosition = "top-right",
            tooltip,
            tooltipPosition = "top",
            onClick,
            ...props
        },
        ref
    ) => {
        const [isPressed, setIsPressed] = useState(false);
        const [ripples, setRipples] = useState<
            Array<{ id: number; x: number; y: number }>
        >([]);
        const [showTooltip, setShowTooltip] = useState(false);
        const buttonRef = useRef<HTMLButtonElement>(null);
        const rippleId = useRef(0);
        // Handle ripple effect
        const handleRipple = (event: React.MouseEvent) => {
            if (!ripple || loading || disabled) return;

            const button = buttonRef.current;
            if (!button) return;

            const rect = button.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const newRipple = {
                id: rippleId.current++,
                x,
                y,
            };

            setRipples((prev) => [...prev, newRipple]);

            // Remove ripple after animation
            setTimeout(() => {
                setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
            }, 600);
        };

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
            if (loading || disabled) return;

            handleRipple(event);
            onClick?.(event);
        };

        // Size configurations
        const sizeConfig = {
            xs: {
                padding: "px-2 py-1",
                text: "text-xs",
                icon: "w-3 h-3",
                gap: "gap-1",
                height: "h-6",
                minWidth: "min-w-6",
            },
            sm: {
                padding: "px-3 py-1.5",
                text: "text-sm",
                icon: "w-4 h-4",
                gap: "gap-1.5",
                height: "h-8",
                minWidth: "min-w-8",
            },
            md: {
                padding: "px-4 py-2.5",
                text: "text-sm",
                icon: "w-5 h-5",
                gap: "gap-2",
                height: "h-10",
                minWidth: "min-w-10",
            },
            lg: {
                padding: "px-6 py-3",
                text: "text-base",
                icon: "w-5 h-5",
                gap: "gap-2",
                height: "h-12",
                minWidth: "min-w-12",
            },
            xl: {
                padding: "px-8 py-4",
                text: "text-lg",
                icon: "w-6 h-6",
                gap: "gap-3",
                height: "h-14",
                minWidth: "min-w-14",
            },
        };

        // Variant configurations
        const variantConfig = {
            primary: {
                base: gradient
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
                    : "bg-emerald-500 hover:bg-emerald-600",
                text: "text-white",
                border: "border-emerald-500 hover:border-emerald-600",
                shadow: shadow
                    ? "shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40"
                    : "",
                focus: "focus:ring-4 focus:ring-emerald-200",
                disabled: "disabled:bg-emerald-300 disabled:border-emerald-300",
            },
            secondary: {
                base: gradient
                    ? "bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300"
                    : "bg-gray-100 hover:bg-gray-200",
                text: "text-gray-700",
                border: "border-gray-200 hover:border-gray-300",
                shadow: shadow
                    ? "shadow-lg shadow-gray-500/10 hover:shadow-gray-500/20"
                    : "",
                focus: "focus:ring-4 focus:ring-gray-200",
                disabled:
                    "disabled:bg-gray-50 disabled:border-gray-100 disabled:text-gray-400",
            },
            success: {
                base: gradient
                    ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    : "bg-green-500 hover:bg-green-600",
                text: "text-white",
                border: "border-green-500 hover:border-green-600",
                shadow: shadow
                    ? "shadow-lg shadow-green-500/25 hover:shadow-green-500/40"
                    : "",
                focus: "focus:ring-4 focus:ring-green-200",
                disabled: "disabled:bg-green-300 disabled:border-green-300",
            },
            danger: {
                base: gradient
                    ? "bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600"
                    : "bg-red-500 hover:bg-red-600",
                text: "text-white",
                border: "border-red-500 hover:border-red-600",
                shadow: shadow
                    ? "shadow-lg shadow-red-500/25 hover:shadow-red-500/40"
                    : "",
                focus: "focus:ring-4 focus:ring-red-200",
                disabled: "disabled:bg-red-300 disabled:border-red-300",
            },
            warning: {
                base: gradient
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                    : "bg-amber-500 hover:bg-amber-600",
                text: "text-white",
                border: "border-amber-500 hover:border-amber-600",
                shadow: shadow
                    ? "shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40"
                    : "",
                focus: "focus:ring-4 focus:ring-amber-200",
                disabled: "disabled:bg-amber-300 disabled:border-amber-300",
            },
            info: {
                base: gradient
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                    : "bg-blue-500 hover:bg-blue-600",
                text: "text-white",
                border: "border-blue-500 hover:border-blue-600",
                shadow: shadow
                    ? "shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                    : "",
                focus: "focus:ring-4 focus:ring-blue-200",
                disabled: "disabled:bg-blue-300 disabled:border-blue-300",
            },
            ghost: {
                base: "bg-transparent hover:bg-emerald-50",
                text: "text-emerald-600 hover:text-emerald-700",
                border: "border-transparent",
                shadow: "",
                focus: "focus:ring-4 focus:ring-emerald-200",
                disabled:
                    "disabled:text-emerald-300 disabled:hover:bg-transparent",
            },
            outline: {
                base: "bg-transparent hover:bg-emerald-50 border-2",
                text: "text-emerald-600 hover:text-emerald-700",
                border: "border-emerald-500 hover:border-emerald-600",
                shadow: "",
                focus: "focus:ring-4 focus:ring-emerald-200",
                disabled:
                    "disabled:text-emerald-300 disabled:border-emerald-200 disabled:hover:bg-transparent",
            },
            link: {
                base: "bg-transparent hover:bg-transparent",
                text: "text-emerald-600 hover:text-emerald-700 underline underline-offset-4 decoration-2 hover:decoration-emerald-400",
                border: "border-transparent",
                shadow: "",
                focus: "focus:ring-4 focus:ring-emerald-200 focus:rounded-md",
                disabled: "disabled:text-emerald-300 disabled:no-underline",
            },
        };

        // Shape configurations
        const shapeConfig = {
            rounded: "rounded-xl",
            pill: "rounded-full",
            square: "rounded-none",
        };

        const currentSize = sizeConfig[size];
        const currentVariant = variantConfig[variant];
        const currentShape = shapeConfig[shape];

        const isDisabled = disabled || loading;
        const Component = href ? "a" : as;

        const buttonClasses = `
            relative inline-flex items-center justify-center font-semibold
            transition-all duration-200 ease-in-out overflow-hidden
            border-2 focus:outline-none
            ${currentSize.padding}
            ${currentSize.text}
            ${currentSize.gap}
            ${currentSize.height}
            ${fullWidth ? "w-full" : currentSize.minWidth}
            ${currentShape}
            ${currentVariant.base}
            ${currentVariant.text}
            ${currentVariant.border}
            ${currentVariant.shadow}
            ${currentVariant.focus}
            ${currentVariant.disabled}
            ${isDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
            ${
                animateOnHover && !isDisabled
                    ? "hover:scale-105 active:scale-95"
                    : ""
            }
            ${isPressed && !isDisabled ? "scale-95" : ""}
            ${className}
        `;

        const buttonContent = (
            <>
                {/* Ripple Effect */}
                {ripple && (
                    <div className="absolute inset-0 overflow-hidden rounded-inherit">
                        <AnimatePresence>
                            {ripples.map((ripple) => (
                                <motion.div
                                    key={ripple.id}
                                    initial={{ scale: 0, opacity: 0.5 }}
                                    animate={{ scale: 4, opacity: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="absolute bg-white/30 rounded-full pointer-events-none"
                                    style={{
                                        left: ripple.x - 10,
                                        top: ripple.y - 10,
                                        width: 20,
                                        height: 20,
                                    }}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {/* Content */}
                <span className="relative flex items-center justify-center gap-inherit">
                    {/* Left Icon */}
                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0, rotate: 180 }}
                                animate={{ opacity: 1, rotate: 0 }}
                                exit={{ opacity: 0, rotate: -180 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Loader2
                                    className={`${currentSize.icon} animate-spin ${iconClassName}`}
                                />
                            </motion.div>
                        ) : leftIcon ? (
                            <motion.div
                                key="left-icon"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.2 }}
                                className={`${iconClassName} mr-2`}
                            >
                                {typeof leftIcon === "string" ? (
                                    <span className={currentSize.icon}>
                                        {leftIcon}
                                    </span>
                                ) : (
                                    React.cloneElement(
                                        leftIcon as React.ReactElement,
                                        {
                                            className: `${currentSize.icon} ${
                                                (leftIcon as any)?.props
                                                    ?.className || ""
                                            }`,
                                        }
                                    )
                                )}
                            </motion.div>
                        ) : null}
                    </AnimatePresence>

                    {/* Text Content */}
                    <AnimatePresence mode="wait">
                        {loading && loadingText ? (
                            <motion.span
                                key="loading-text"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="whitespace-nowrap"
                            >
                                {loadingText}
                            </motion.span>
                        ) : (
                            <motion.span
                                key="children"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="whitespace-nowrap"
                            >
                                {children}
                            </motion.span>
                        )}
                    </AnimatePresence>

                    {/* Right Icon */}
                    <AnimatePresence>
                        {rightIcon && !loading && (
                            <motion.div
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.2 }}
                                className={iconClassName}
                            >
                                {typeof rightIcon === "string" ? (
                                    <span className={currentSize.icon}>
                                        {rightIcon}
                                    </span>
                                ) : (
                                    React.cloneElement(
                                        rightIcon as React.ReactElement,
                                        {
                                            className: `${currentSize.icon} ${
                                                (rightIcon as any)?.props
                                                    ?.className || ""
                                            }`,
                                        }
                                    )
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* External Link Icon */}
                    {external && href && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="ml-1"
                        >
                            <ExternalLink className="w-3 h-3" />
                        </motion.div>
                    )}
                </span>

                {/* Badge */}
                <AnimatePresence>
                    {badge && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className={`
                                absolute z-10
                                ${
                                    badgePosition === "top-right"
                                        ? "-top-1 -right-1"
                                        : ""
                                }
                                ${
                                    badgePosition === "top-left"
                                        ? "-top-1 -left-1"
                                        : ""
                                }
                                ${
                                    badgePosition === "bottom-right"
                                        ? "-bottom-1 -right-1"
                                        : ""
                                }
                                ${
                                    badgePosition === "bottom-left"
                                        ? "-bottom-1 -left-1"
                                        : ""
                                }
                            `}
                        >
                            {badge}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Nature Theme Sparkles */}
                {gradient && variant === "primary" && !isDisabled && (
                    <motion.div
                        className="absolute inset-0 opacity-20"
                        animate={{
                            background: [
                                "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                                "radial-gradient(circle at 80% 80%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                                "radial-gradient(circle at 40% 60%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                            ],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                )}
            </>
        );

        return (
            <div className={`relative inline-block ${containerClassName}`}>
                <motion.div
                    whileHover={
                        animateOnHover && !isDisabled ? { scale: 1.02 } : {}
                    }
                    whileTap={!isDisabled ? { scale: 0.98 } : {}}
                    onMouseDown={() => setIsPressed(true)}
                    onMouseUp={() => setIsPressed(false)}
                    onMouseLeave={() => {
                        setIsPressed(false);
                        if (tooltip) setShowTooltip(false);
                    }}
                    onMouseEnter={() => tooltip && setShowTooltip(true)}
                >
                    {Component === "a" ? (
                        <a
                            href={href}
                            target={external ? "_blank" : target}
                            rel={external ? "noopener noreferrer" : undefined}
                            className={buttonClasses}
                            aria-disabled={isDisabled}
                            {...(props as any)}
                        >
                            {buttonContent}
                        </a>
                    ) : (
                        <button
                            ref={buttonRef}
                            type="button"
                            disabled={isDisabled}
                            onClick={handleClick}
                            className={buttonClasses}
                            {...props}
                        >
                            {buttonContent}
                        </button>
                    )}
                </motion.div>

                {/* Tooltip */}
                <AnimatePresence>
                    {tooltip && showTooltip && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                                y: tooltipPosition === "top" ? 10 : -10,
                            }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{
                                opacity: 0,
                                scale: 0.8,
                                y: tooltipPosition === "top" ? 10 : -10,
                            }}
                            className={`
                                absolute z-50 px-2 py-1 text-xs font-medium text-white 
                                bg-gray-900 rounded-lg shadow-lg whitespace-nowrap
                                ${
                                    tooltipPosition === "top"
                                        ? "bottom-full mb-2"
                                        : ""
                                }
                                ${
                                    tooltipPosition === "bottom"
                                        ? "top-full mt-2"
                                        : ""
                                }
                                ${
                                    tooltipPosition === "left"
                                        ? "right-full mr-2 top-1/2 -translate-y-1/2"
                                        : ""
                                }
                                ${
                                    tooltipPosition === "right"
                                        ? "left-full ml-2 top-1/2 -translate-y-1/2"
                                        : ""
                                }
                                ${
                                    tooltipPosition === "top" ||
                                    tooltipPosition === "bottom"
                                        ? "left-1/2 -translate-x-1/2"
                                        : ""
                                }
                            `}
                        >
                            {tooltip}
                            {/* Tooltip Arrow */}
                            <div
                                className={`
                                    absolute w-2 h-2 bg-gray-900 transform rotate-45
                                    ${
                                        tooltipPosition === "top"
                                            ? "top-full -mt-1 left-1/2 -translate-x-1/2"
                                            : ""
                                    }
                                    ${
                                        tooltipPosition === "bottom"
                                            ? "bottom-full -mb-1 left-1/2 -translate-x-1/2"
                                            : ""
                                    }
                                    ${
                                        tooltipPosition === "left"
                                            ? "left-full -ml-1 top-1/2 -translate-y-1/2"
                                            : ""
                                    }
                                    ${
                                        tooltipPosition === "right"
                                            ? "right-full -mr-1 top-1/2 -translate-y-1/2"
                                            : ""
                                    }
                                `}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }
);

Button.displayName = "Button";
export default Button;
