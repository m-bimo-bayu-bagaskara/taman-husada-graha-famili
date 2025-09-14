import React from "react";
import { motion } from "framer-motion";
import { FormProps } from "./types";

const Form: React.FC<FormProps> = ({
    onSubmit,
    disabled = false,
    loading = false,
    className = "",
    encType = "multipart/form-data",
    children,
    ...props
}) => {
    return (
        <motion.form
            className={className}
            onSubmit={onSubmit}
            encType={encType}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            {...props}
        >
            <fieldset disabled={disabled || loading} className="space-y-6">
                {children}
            </fieldset>
        </motion.form>
    );
};

export default Form;
