const Input = ({
  label,
  id,
  error,
  className = '',
  ...props
}) => (
  <div className={`form-field ${className}`}>
    {label && (
      <label htmlFor={id} className="form-field__label">
        {label}
      </label>
    )}
    <input id={id} className={`form-field__input ${error ? 'form-field__input--error' : ''}`} {...props} />
    {error && <span className="form-field__error">{error}</span>}
  </div>
);

export default Input;
