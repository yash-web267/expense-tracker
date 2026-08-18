import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { CATEGORY_LABELS, CHART_COLORS } from '../../utils/constants.js';
import { formatCurrency } from '../../utils/formatters.js';

const CategoryChart = ({ data = [], title }) => {
  if (!data.length) {
    return <p className="chart-empty">No category data available</p>;
  }

  const chartData = data.map((item, index) => ({
    name: CATEGORY_LABELS[item.category] || item.category,
    value: item.total,
    color: CHART_COLORS.palette[index % CHART_COLORS.palette.length],
  }));

  return (
    <div className="category-chart">
      {title && <h4 className="chart-title">{title}</h4>}
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            innerRadius={50}
            paddingAngle={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
