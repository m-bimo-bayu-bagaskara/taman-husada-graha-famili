import React from "react";
import { motion } from "framer-motion";
import { ButtonGroupProps } from "./types";

const ButtonGroup: React.FC<ButtonGroupProps> = ({
    children,
    orientation = "horizontal",
    size = "md",
    variant = "primary",
    spacing = "none",
    className = "",
    attached = false,
}) => {
    const spacingConfig = {
        none: "gap-0",
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3",
    };

    const containerClasses = `
        inline-flex
        ${orientation === "horizontal" ? "flex-row" : "flex-col"}
        ${attached ? "gap-0" : spacingConfig[spacing]}
        ${
            attached && orientation === "horizontal"
                ? "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px"
                : ""
        }
        ${
            attached && orientation === "vertical"
                ? "[&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:not(:first-child)]:-mt-px"
                : ""
        }
        ${className}
    `;

    return (
        <motion.div
            className={containerClasses}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            role="group"
        >
            {React.Children.map(children, (child, index) => {
                if (React.isValidElement(child)) {
                    return React.cloneElement<typeof child.props>(child, {
                        size: (child.props as any).size || size,
                        variant: (child.props as any).variant || variant,
                        key: index,
                    });
                }
                return child;
            })}
        </motion.div>
    );
};

ButtonGroup.displayName = "ButtonGroup";
export default ButtonGroup;
