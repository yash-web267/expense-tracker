import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as transactionService from '../services/transactionService.js';
import TransactionFilters from '../components/transactions/TransactionFilters.jsx';
import TransactionRow from '../components/transactions/TransactionRow.jsx';
import TransactionCard from '../components/transactions/TransactionCard.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import ErrorAlert from '../components/ui/ErrorAlert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Pagination from '../components/ui/Pagination.jsx';
import Button from '../components/ui/Button.jsx';
import { getErrorMessage } from '../utils/formatters.js';

const DEFAULT_FILTERS = {
  type: '',
  category: '',
  startDate: '',
  endDate: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [categories, setCategories] = useState({ income: [], expense: [] });
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categoryError, setCategoryError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await transactionService.getCategories();
      setCategories(data);
      setCategoryError('');
    } catch (err) {
      setCategoryError(getErrorMessage(err));
    }
  }, []);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page,
        limit: 10,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      };
      if (filters.type) params.type = filters.type;
      if (filters.category) params.category = filters.category;
      if (filters.startDate) params.startDate = new Date(filters.startDate).toISOString();
      if (filters.endDate) params.endDate = new Date(filters.endDate).toISOString();
      if (search.trim()) params.search = search.trim();

      const data = await transactionService.getTransactions(params);
      setTransactions(data.transactions);
      setPagination(data.pagination);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, filters, search]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSearch('');
    setPage(1);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await transactionService.deleteTransaction(deleteTarget._id);
      setDeleteTarget(null);
      fetchTransactions();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const handleModalKeyDown = (e) => {
    if (e.key === 'Escape') setDeleteTarget(null);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">
            {pagination.total} transaction{pagination.total !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link to="/transactions/new">
          <Button>Add Transaction</Button>
        </Link>
      </div>

      <TransactionFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        categories={categories}
        search={search}
        onSearchChange={handleSearchChange}
      />

      <ErrorAlert message={categoryError} onRetry={fetchCategories} />
      <ErrorAlert message={error} onRetry={fetchTransactions} />

      {loading ? (
        <div className="page-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : transactions.length === 0 ? (
        <EmptyState
          title={search ? 'No matching transactions' : 'No transactions found'}
          description={
            search
              ? 'Try adjusting your search or filters.'
              : 'Add your first transaction to get started.'
          }
          action={
            !search && (
              <Link to="/transactions/new">
                <Button>Add Transaction</Button>
              </Link>
            )
          }
        />
      ) : (
        <>
          <div className="table-wrapper card table-wrapper--desktop">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <TransactionRow
                    key={tx._id}
                    transaction={tx}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="tx-cards tx-cards--mobile">
            {transactions.map((tx) => (
              <TransactionCard
                key={tx._id}
                transaction={tx}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      {deleteTarget && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          onKeyDown={handleModalKeyDown}
          onClick={() => setDeleteTarget(null)}
        >
          <div className="modal card" onClick={(e) => e.stopPropagation()}>
            <h3 id="delete-modal-title">Delete Transaction</h3>
            <p>
              Are you sure you want to delete &quot;{deleteTarget.title}&quot;? This action
              cannot be undone.
            </p>
            <div className="modal__actions">
              <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
              <Button variant="danger" loading={deleting} onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
