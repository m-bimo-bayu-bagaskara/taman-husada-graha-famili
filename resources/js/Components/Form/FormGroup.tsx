import React from "react";
import { FormGroupProps } from "./types";
import { motion, AnimatePresence } from "framer-motion";

const FormGroup: React.FC<FormGroupProps> = ({
    children,
    label,
    htmlFor,
    error,
    hint,
    required = false,
    className = "",
    labelClassName = "",
    errorClassName = "",
    hintClassName = "",
}) => {
    return (
        <div className={`form-group ${className}`}>
            {label && (
                <label
                    htmlFor={htmlFor}
                    className={`block text-sm font-medium text-gray-700 mb-1 ${labelClassName}`}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            {children}

            {/* Error Message */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`text-sm text-red-600 mt-1 ${errorClassName}`}
                    >
                        {error}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hint */}
            {hint && !error && (
                <div className={`text-xs text-gray-500 mt-1 ${hintClassName}`}>
                    {hint}
                </div>
            )}
        </div>
    );
};

export default FormGroup;
