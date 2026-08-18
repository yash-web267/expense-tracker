import mongoose from 'mongoose';

export const toObjectId = (userId) =>
  userId instanceof mongoose.Types.ObjectId
    ? userId
    : new mongoose.Types.ObjectId(userId);

export const buildYearDateRange = (year) => ({
  $gte: new Date(`${year}-01-01T00:00:00.000Z`),
  $lte: new Date(`${year}-12-31T23:59:59.999Z`),
});

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const buildTransactionFilter = (userId, query = {}) => {
  const filter = { user: toObjectId(userId) };

  if (query.type) {
    filter.type = query.type;
  }

  if (query.category) {
    filter.category = query.category;
  }

  if (query.startDate || query.endDate) {
    filter.date = {};

    if (query.startDate) {
      filter.date.$gte = new Date(query.startDate);
    }

    if (query.endDate) {
      filter.date.$lte = new Date(query.endDate);
    }
  }

  if (query.search?.trim()) {
    const pattern = escapeRegex(query.search.trim());
    filter.$or = [
      { title: { $regex: pattern, $options: 'i' } },
      { description: { $regex: pattern, $options: 'i' } },
    ];
  }

  return filter;
};

export default buildTransactionFilter;
