const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => (
  <button
    type={type}
    className={`btn btn--${variant} btn--${size} ${className}`}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? <span className="btn__loader" /> : children}
  </button>
);

export default Button;
