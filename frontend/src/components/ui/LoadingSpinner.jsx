const LoadingSpinner = ({ size = 'md' }) => (
  <div className={`spinner spinner--${size}`} role="status" aria-label="Loading">
    <span className="sr-only">Loading...</span>
  </div>
);

export default LoadingSpinner;
