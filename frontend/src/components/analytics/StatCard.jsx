import { formatCurrency } from '../../utils/formatters.js';

const StatCard = ({ label, value, variant = 'default', subtext }) => (
  <div className={`stat-card stat-card--${variant}`}>
    <p className="stat-card__label">{label}</p>
    <p className="stat-card__value">{formatCurrency(value)}</p>
    {subtext && <p className="stat-card__subtext">{subtext}</p>}
  </div>
);

export default StatCard;
