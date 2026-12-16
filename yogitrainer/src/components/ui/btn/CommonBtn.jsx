import styles from "./btn.module.css";

export default function CommonBtn({
  children,
  href,
  onClick,
  type = "button",
  target,
  rel,
  disabled = false,
  className = "",
  ...props
}) {
  const buttonClass = `${styles.commonBtn} ${className}`.trim();

  // Si une URL est fournie, le composant devient un lien.
  if (href) {
    const isExternal = target === "_blank";

    return (
      <a
        href={href}
        target={target}
        rel={isExternal ? rel || "noopener noreferrer" : rel}
        className={buttonClass}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={
          disabled
            ? (event) => event.preventDefault()
            : onClick
        }
        {...props}
      >
        {children}
      </a>
    );
  }

  // Sinon, il devient un bouton d'action.
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClass}
      {...props}
    >
      {children}
    </button>
  );
}