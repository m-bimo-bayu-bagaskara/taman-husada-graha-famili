import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";
import { FloatingActionButtonProps } from "./types";

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
    children,
    position = "bottom-right",
    offset = { x: 24, y: 24 },
    backdrop = false,
    size = "lg",
    ...props
}) => {
    const positionConfig = {
        "bottom-right": "bottom-0 right-0",
        "bottom-left": "bottom-0 left-0",
        "top-right": "top-0 right-0",
        "top-left": "top-0 left-0",
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={`
                    fixed z-50
                    ${positionConfig[position]}
                `}
                style={{
                    marginRight: position.includes("right")
                        ? offset.x
                        : undefined,
                    marginLeft: position.includes("left")
                        ? offset.x
                        : undefined,
                    marginBottom: position.includes("bottom")
                        ? offset.y
                        : undefined,
                    marginTop: position.includes("top") ? offset.y : undefined,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {backdrop && (
                    <div className="absolute inset-0 bg-black/20 rounded-full blur-xl -z-10 scale-110" />
                )}

                <Button
                    size={size}
                    shape="pill"
                    shadow={true}
                    gradient={true}
                    animateOnHover={true}
                    {...props}
                >
                    {children}
                </Button>
            </motion.div>
        </AnimatePresence>
    );
};

FloatingActionButton.displayName = "FloatingActionButton";
export default FloatingActionButton;
