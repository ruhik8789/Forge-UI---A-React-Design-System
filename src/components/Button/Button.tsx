import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import "./Button.css";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
    className,
    variant = "primary",
    size = "md",
    isLoading = false,
    disabled,
    children,
    type = "button",
    ...props
}, ref) => {
    return (
        <button ref={ref} type={type} className={cn("forge-button", `forge-button--${variant}`, `forge-button--${size}`, className)} disabled={disabled || isLoading} aria-busy={isLoading || undefined} {...props}>
            {isLoading ? (
                <span className="forge-button_spinner" aria-hidden="true"/>
            ) : null}

            <span className="forge-button_content">
                {children}
            </span>
        </button>
    )
})

Button.displayName = "Button";