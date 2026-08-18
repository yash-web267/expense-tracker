const Select = ({
  label,
  id,
  error,
  options = [],
  placeholder,
  className = '',
  ...props
}) => (
  <div className={`form-field ${className}`}>
    {label && (
      <label htmlFor={id} className="form-field__label">
        {label}
      </label>
    )}
    <select id={id} className={`form-field__input ${error ? 'form-field__input--error' : ''}`} {...props}>
      {placeholder && (
        <option value="">{placeholder}</option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && <span className="form-field__error">{error}</span>}
  </div>
);

export default Select;
