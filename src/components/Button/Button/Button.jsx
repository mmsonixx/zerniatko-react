import styles from "./Button.module.scss";
import clsx from "clsx";

export const Button = ({
  children,
  variant = "primary",
  disabled = false,
  type = "button",
  onClick,
  className,
}) => {
  return (
    <button
      type={type}
      className={clsx(
        styles.button,
        className,
        {
          [styles["button--primary"]]: variant === "primary",
          [styles["button--footer"]]: variant === "footer",
          [styles["button--disabled"]]: disabled,
        }
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};