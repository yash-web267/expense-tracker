import { Link } from 'react-router-dom';
import { CATEGORY_LABELS } from '../../utils/constants.js';
import { formatCurrency, formatDate } from '../../utils/formatters.js';
import Button from '../ui/Button.jsx';

const TransactionCard = ({ transaction, onDelete }) => (
  <div className="tx-card card">
    <div className="tx-card__header">
      <div>
        <p className="tx-card__title">{transaction.title}</p>
        <p className="tx-card__meta">
          {CATEGORY_LABELS[transaction.category] || transaction.category} · {formatDate(transaction.date)}
        </p>
      </div>
      <span className={`badge badge--${transaction.type}`}>{transaction.type}</span>
    </div>
    {transaction.description && (
      <p className="tx-card__desc">{transaction.description}</p>
    )}
    <div className="tx-card__footer">
      <span className={`tx-amount tx-amount--${transaction.type}`}>
        {transaction.type === 'income' ? '+' : '-'}
        {formatCurrency(transaction.amount)}
      </span>
      <div className="tx-actions">
        <Link to={`/transactions/${transaction._id}/edit`}>
          <Button variant="ghost" size="sm">Edit</Button>
        </Link>
        <Button variant="danger" size="sm" onClick={() => onDelete(transaction)}>
          Delete
        </Button>
      </div>
    </div>
  </div>
);

export default TransactionCard;
