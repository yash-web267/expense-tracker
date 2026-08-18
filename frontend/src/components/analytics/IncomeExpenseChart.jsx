import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CHART_COLORS } from '../../utils/constants.js';
import { formatCurrency, formatCurrencyCompact } from '../../utils/formatters.js';

const IncomeExpenseChart = ({ income = 0, expenses = 0 }) => {
  const data = [
    { name: 'Income', amount: income, fill: CHART_COLORS.income },
    { name: 'Expenses', amount: expenses, fill: CHART_COLORS.expense },
  ];

  if (income === 0 && expenses === 0) {
    return <p className="chart-empty">No data to display</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
        <XAxis type="number" tickFormatter={formatCurrencyCompact} />
        <YAxis type="category" dataKey="name" width={80} />
        <Tooltip formatter={(value) => formatCurrency(value)} />
        <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default IncomeExpenseChart;
