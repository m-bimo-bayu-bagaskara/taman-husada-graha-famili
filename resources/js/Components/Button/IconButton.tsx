import React from "react";
import Button from "./Button";
import { IconButtonProps } from "./types";

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ icon, size = "md", shape = "rounded", ...props }, ref) => {
        const sizeConfig = {
            xs: "p-1",
            sm: "p-1.5",
            md: "p-2.5",
            lg: "p-3",
            xl: "p-4",
        };

        return (
            <Button
                ref={ref}
                size={size}
                shape={shape}
                className={`${sizeConfig[size]} aspect-square`}
                leftIcon={icon}
                {...props}
            >
                <span className="sr-only">{props["aria-label"]}</span>
            </Button>
        );
    }
);

IconButton.displayName = "IconButton";
export default IconButton;
