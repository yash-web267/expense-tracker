import { Component } from 'react';
import Button from './Button.jsx';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-center">
          <div className="empty-state">
            <h3 className="empty-state__title">Something went wrong</h3>
            <p className="empty-state__desc">An unexpected error occurred. Please reload the page.</p>
            <Button onClick={() => window.location.reload()}>Reload</Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
