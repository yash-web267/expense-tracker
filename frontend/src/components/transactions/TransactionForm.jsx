import { useEffect, useState } from 'react';
import Input from '../ui/Input.jsx';
import Select from '../ui/Select.jsx';
import Button from '../ui/Button.jsx';
import { CATEGORY_LABELS } from '../../utils/constants.js';
import { formatDateInput } from '../../utils/formatters.js';

const TransactionForm = ({ initialData, categories, onSubmit, loading, submitLabel = 'Save' }) => {
  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: '',
    date: formatDateInput(new Date()),
    description: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        amount: String(initialData.amount || ''),
        type: initialData.type || 'expense',
        category: initialData.category || '',
        date: formatDateInput(initialData.date || new Date()),
        description: initialData.description || '',
      });
    }
  }, [initialData]);

  const categoryOptions = (form.type === 'income' ? categories.income : categories.expense).map(
    (c) => ({ value: c, label: CATEGORY_LABELS[c] || c })
  );

  const handleChange = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'type') {
        next.category = '';
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    else if (form.title.trim().length < 2) newErrors.title = 'Title must be at least 2 characters';
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = 'Valid amount is required';
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.date) newErrors.date = 'Date is required';
    if (form.description.length > 500) newErrors.description = 'Description cannot exceed 500 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
      description: form.description.trim(),
    });
  };

  return (
    <form className="tx-form card" onSubmit={handleSubmit}>
      <Input
        id="title"
        label="Title"
        value={form.title}
        onChange={(e) => handleChange('title', e.target.value)}
        error={errors.title}
        placeholder="e.g. Grocery shopping"
      />
      <div className="tx-form__row">
        <Input
          id="amount"
          label="Amount"
          type="number"
          min="0.01"
          step="0.01"
          value={form.amount}
          onChange={(e) => handleChange('amount', e.target.value)}
          error={errors.amount}
          placeholder="0.00"
        />
        <Select
          id="type"
          label="Type"
          value={form.type}
          onChange={(e) => handleChange('type', e.target.value)}
          options={[
            { value: 'income', label: 'Income' },
            { value: 'expense', label: 'Expense' },
          ]}
        />
      </div>
      <div className="tx-form__row">
        <Select
          id="category"
          label="Category"
          placeholder="Select category"
          value={form.category}
          onChange={(e) => handleChange('category', e.target.value)}
          options={categoryOptions}
          error={errors.category}
        />
        <Input
          id="date"
          label="Date"
          type="date"
          value={form.date}
          onChange={(e) => handleChange('date', e.target.value)}
          error={errors.date}
        />
      </div>
      <div className="form-field">
        <label htmlFor="description" className="form-field__label">Description (optional)</label>
        <textarea
          id="description"
          className="form-field__input form-field__textarea"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          placeholder="Add notes..."
        />
      </div>
      <div className="tx-form__actions">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default TransactionForm;
