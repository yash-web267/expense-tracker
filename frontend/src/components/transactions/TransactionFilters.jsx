import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import Button from '../ui/Button.jsx';
import { CATEGORY_LABELS } from '../../utils/constants.js';

const TransactionFilters = ({
  filters,
  onChange,
  onReset,
  categories,
  search,
  onSearchChange,
}) => {
  const categoryOptions = [
    ...(categories?.income || []).map((c) => ({ value: c, label: CATEGORY_LABELS[c] || c })),
    ...(categories?.expense || []).map((c) => ({ value: c, label: CATEGORY_LABELS[c] || c })),
  ];

  return (
    <div className="filters">
      <Input
        id="search"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="filters__search"
      />
      <Select
        id="type"
        placeholder="All types"
        value={filters.type}
        onChange={(e) => onChange('type', e.target.value)}
        options={[
          { value: 'income', label: 'Income' },
          { value: 'expense', label: 'Expense' },
        ]}
      />
      <Select
        id="category"
        placeholder="All categories"
        value={filters.category}
        onChange={(e) => onChange('category', e.target.value)}
        options={categoryOptions}
      />
      <Input
        id="startDate"
        type="date"
        label="From"
        value={filters.startDate}
        onChange={(e) => onChange('startDate', e.target.value)}
      />
      <Input
        id="endDate"
        type="date"
        label="To"
        value={filters.endDate}
        onChange={(e) => onChange('endDate', e.target.value)}
      />
      <Select
        id="sortBy"
        label="Sort by"
        value={filters.sortBy}
        onChange={(e) => onChange('sortBy', e.target.value)}
        options={[
          { value: 'date', label: 'Date' },
          { value: 'amount', label: 'Amount' },
          { value: 'createdAt', label: 'Created' },
        ]}
      />
      <Select
        id="sortOrder"
        label="Order"
        value={filters.sortOrder}
        onChange={(e) => onChange('sortOrder', e.target.value)}
        options={[
          { value: 'desc', label: 'Descending' },
          { value: 'asc', label: 'Ascending' },
        ]}
      />
      <Button variant="secondary" onClick={onReset}>
        Reset
      </Button>
    </div>
  );
};

export default TransactionFilters;
