const ErrorAlert = ({ message, onRetry }) => {
  if (!message) return null;

  return (
    <div className="alert alert--error" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--ghost btn--sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
