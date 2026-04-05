import Record from '../models/Record.js';

export const createNewRecord = async (recordData, userId) => {
  const { amount, type, category, date, note } = recordData;

  const record = await Record.create({
    amount,
    type,
    category,
    date,
    note,
    createdBy: userId,
  });

  return record;
};

export const getFinancialRecords = async (query) => {
  const { type, category, startDate, endDate, search, page = 1, limit = 10 } = query;

  const filter = { isDeleted: false };

  if (type) filter.type = type;
  if (category) filter.category = { $regex: category, $options: 'i' };
  
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  if (search) {
    filter.$or = [
      { category: { $regex: search, $options: 'i' } },
      { note: { $regex: search, $options: 'i' } }
    ];
  }

  const skip = (page - 1) * limit;

  const records = await Record.find(filter)
    .populate('createdBy', 'name email')
    .sort('-date')
    .skip(skip)
    .limit(Number(limit));

  const total = await Record.countDocuments(filter);

  return {
    records,
    page: Number(page),
    limit: Number(limit),
    total,
    totalPages: Math.ceil(total / limit)
  };
};

export const getRecordById = async (id) => {
  const record = await Record.findOne({ _id: id, isDeleted: false }).populate('createdBy', 'name email');
  
  if (!record) {
    const error = new Error('Record not found');
    error.statusCode = 404;
    throw error;
  }
  
  return record;
};

export const updateRecordById = async (id, updateData) => {
  const record = await Record.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updateData,
    { new: true, runValidators: true }
  );

  if (!record) {
    const error = new Error('Record not found');
    error.statusCode = 404;
    throw error;
  }

  return record;
};

export const deleteRecordById = async (id, softDelete = true) => {
  if (softDelete) {
    const record = await Record.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!record) {
      const error = new Error('Record not found');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Record deleted successfully (soft delete)' };
  } else {
    const record = await Record.findOneAndDelete({ _id: id });

    if (!record) {
      const error = new Error('Record not found');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Record deleted successfully (permanent)' };
  }
};
