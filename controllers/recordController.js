import * as recordService from '../services/recordService.js';

// @desc    Create a new financial record
// @route   POST /api/records
// @access  Private/Admin
export const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createNewRecord(req.body, req.user._id);
    res.status(201).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all financial records
// @route   GET /api/records
// @access  Private/Analyst/Admin
export const getRecords = async (req, res, next) => {
  try {
    const data = await recordService.getFinancialRecords(req.query);
    res.status(200).json({
      success: true,
      ...data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single record
// @route   GET /api/records/:id
// @access  Private
export const getRecord = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update financial record
// @route   PATCH /api/records/:id
// @access  Private/Admin
export const updateRecord = async (req, res, next) => {
  try {
    const record = await recordService.updateRecordById(req.params.id, req.body);
    res.status(200).json({
      success: true,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete financial record
// @route   DELETE /api/records/:id
// @access  Private/Admin
export const deleteRecord = async (req, res, next) => {
  try {
    const result = await recordService.deleteRecordById(req.params.id);
    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};
