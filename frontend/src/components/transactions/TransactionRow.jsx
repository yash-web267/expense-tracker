import { Link } from 'react-router-dom';
import { CATEGORY_LABELS } from '../../utils/constants.js';
import { formatCurrency, formatDate } from '../../utils/formatters.js';

const TransactionRow = ({ transaction, onDelete }) => (
  <tr>
    <td>
      <div className="tx-title">{transaction.title}</div>
      {transaction.description && (
        <div className="tx-desc">{transaction.description}</div>
      )}
    </td>
    <td>
      <span className={`badge badge--${transaction.type}`}>{transaction.type}</span>
    </td>
    <td>{CATEGORY_LABELS[transaction.category] || transaction.category}</td>
    <td>{formatDate(transaction.date)}</td>
    <td className={`tx-amount tx-amount--${transaction.type}`}>
      {transaction.type === 'income' ? '+' : '-'}
      {formatCurrency(transaction.amount)}
    </td>
    <td className="tx-actions">
      <Link to={`/transactions/${transaction._id}/edit`} className="btn btn--ghost btn--sm">
        Edit
      </Link>
      <button type="button" className="btn btn--danger btn--sm" onClick={() => onDelete(transaction)}>
        Delete
      </button>
    </td>
  </tr>
);

export default TransactionRow;
