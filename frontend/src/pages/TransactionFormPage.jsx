import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as transactionService from '../services/transactionService.js';
import TransactionForm from '../components/transactions/TransactionForm.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import ErrorAlert from '../components/ui/ErrorAlert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';
import { getErrorMessage } from '../utils/formatters.js';

const TransactionFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [categories, setCategories] = useState({ income: [], expense: [] });
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const cats = await transactionService.getCategories();
        setCategories(cats);

        if (isEdit) {
          const tx = await transactionService.getTransaction(id);
          setInitialData(tx);
        }
      } catch (err) {
        setError(getErrorMessage(err));
        setLoadFailed(true);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, isEdit]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setError('');
    try {
      if (isEdit) {
        await transactionService.updateTransaction(id, data);
      } else {
        await transactionService.createTransaction(data);
      }
      navigate('/transactions');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (loadFailed) {
    return (
      <div className="page">
        <EmptyState
          title="Unable to load transaction"
          description={error}
          action={
            <Link to="/transactions">
              <Button variant="secondary">Back to transactions</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">{isEdit ? 'Edit Transaction' : 'Add Transaction'}</h1>
          <p className="page-subtitle">
            {isEdit ? 'Update transaction details' : 'Record a new income or expense'}
          </p>
        </div>
        <Link to="/transactions">
          <Button variant="secondary">Back to list</Button>
        </Link>
      </div>

      <ErrorAlert message={error} />

      <TransactionForm
        initialData={initialData}
        categories={categories}
        onSubmit={handleSubmit}
        loading={submitting}
        submitLabel={isEdit ? 'Update Transaction' : 'Add Transaction'}
      />
    </div>
  );
};

export default TransactionFormPage;
