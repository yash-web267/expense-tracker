import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as analyticsService from '../services/analyticsService.js';
import StatCard from '../components/analytics/StatCard.jsx';
import MonthlyChart from '../components/analytics/MonthlyChart.jsx';
import YearlyChart from '../components/analytics/YearlyChart.jsx';
import CategoryChart from '../components/analytics/CategoryChart.jsx';
import IncomeExpenseChart from '../components/analytics/IncomeExpenseChart.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import ErrorAlert from '../components/ui/ErrorAlert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Button from '../components/ui/Button.jsx';
import { CATEGORY_LABELS } from '../utils/constants.js';
import { formatCurrency, formatDate, getErrorMessage } from '../utils/formatters.js';

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await analyticsService.getDashboard({ year, recentLimit: 5 });
      setDashboard(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [year]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="page-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <ErrorAlert message={error} onRetry={fetchDashboard} />
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="page">
        <EmptyState title="Unable to load dashboard" description="Please try again." />
      </div>
    );
  }

  const { overview, monthly, yearly, categoryBreakdown, recentTransactions } = dashboard;
  const hasData = overview.incomeCount > 0 || overview.expenseCount > 0;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your financial overview</p>
        </div>
        <div className="page-header__actions">
          <select
            className="form-field__input year-select"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <Link to="/transactions/new">
            <Button>Add Transaction</Button>
          </Link>
        </div>
      </div>

      {!hasData ? (
        <EmptyState
          title="No transactions yet"
          description="Add your first income or expense to see analytics here."
          action={
            <Link to="/transactions/new">
              <Button>Add Transaction</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className="stats-grid">
            <StatCard label="Total Income" value={overview.totalIncome} variant="income" />
            <StatCard label="Total Expenses" value={overview.totalExpenses} variant="expense" />
            <StatCard
              label="Balance"
              value={overview.balance}
              variant={overview.balance >= 0 ? 'income' : 'expense'}
            />
          </div>

          <div className="dashboard-grid">
            <div className="card chart-card">
              <h3 className="card__title">Income vs Expenses</h3>
              <IncomeExpenseChart income={overview.totalIncome} expenses={overview.totalExpenses} />
            </div>

            <div className="card chart-card">
              <h3 className="card__title">Monthly Summary ({year})</h3>
              <MonthlyChart data={monthly} />
            </div>

            <div className="card chart-card">
              <h3 className="card__title">Yearly Summary</h3>
              <YearlyChart data={yearly} />
            </div>

            <div className="card chart-card">
              <h3 className="card__title">Spending by Category</h3>
              <CategoryChart data={categoryBreakdown.expenses} />
            </div>

            <div className="card chart-card">
              <h3 className="card__title">Income by Category</h3>
              <CategoryChart data={categoryBreakdown.income} />
            </div>

            <div className="card">
              <div className="card__header">
                <h3 className="card__title">Recent Transactions</h3>
                <Link to="/transactions" className="link">View all</Link>
              </div>
              {recentTransactions.length === 0 ? (
                <p className="chart-empty">No recent transactions</p>
              ) : (
                <ul className="recent-list">
                  {recentTransactions.map((tx) => (
                    <li key={tx._id} className="recent-list__item">
                      <div>
                        <p className="recent-list__title">{tx.title}</p>
                        <p className="recent-list__meta">
                          {CATEGORY_LABELS[tx.category]} · {formatDate(tx.date)}
                        </p>
                      </div>
                      <span className={`tx-amount tx-amount--${tx.type}`}>
                        {tx.type === 'income' ? '+' : '-'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
