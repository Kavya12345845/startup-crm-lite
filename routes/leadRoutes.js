import { Router } from 'express';
import { body } from 'express-validator';
import protect from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import {
  getLeads,
  createLead,
  getLeadById,
  updateLead,
  updateLeadStatus,
  deleteLead,
  getLeadStats,
  getMonthlyStats,
  searchLeads,
} from '../controllers/leadController.js';

const router = Router();

// Apply protect middleware to ALL routes in this file
router.use(protect);

// Validation Rules for Creating and Updating Leads
const leadValidationRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('company')
    .trim()
    .notEmpty().withMessage('Company is required'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Email must be a valid email address'),
  body('phone')
    .optional()
    .trim(),
  body('status')
    .trim()
    .notEmpty().withMessage('Status is required')
    .isIn(['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'])
    .withMessage('Status must be one of: New, Contacted, Meeting Scheduled, Proposal Sent, Won, Lost'),
  body('source')
    .trim()
    .notEmpty().withMessage('Source is required')
    .isIn(['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'])
    .withMessage('Source must be one of: Website, Referral, LinkedIn, Cold Call, Email Campaign, Other'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage('Notes cannot exceed 1000 characters'),
  body('value')
    .optional()
    .isNumeric().withMessage('Value must be a number')
    .isFloat({ min: 0 }).withMessage('Value must be a positive number'),
];

// Validation Rules for patching status only
const patchStatusRules = [
  body('status')
    .trim()
    .notEmpty().withMessage('Status is required')
    .isIn(['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'])
    .withMessage('Status must be one of: New, Contacted, Meeting Scheduled, Proposal Sent, Won, Lost'),
];

// ─── Analytics & Aggregation Routes ────────────────────────────────────────
// Must be declared BEFORE /:id routes to prevent wildcard collision
router.get('/stats/summary', getLeadStats);
router.get('/stats/monthly', getMonthlyStats);

// ─── Autocomplete Search ───────────────────────────────────────────────────
// GET /api/leads/search?q=ali&limit=5
// Returns lightweight results for the SearchBar debounce feature
router.get('/search', searchLeads);

// ─── Collection Routes ─────────────────────────────────────────────────────
router.get('/', getLeads);
router.post('/', validate(leadValidationRules), createLead);

// ─── Single Item Routes ────────────────────────────────────────────────────
router.get('/:id', getLeadById);
router.put('/:id', validate(leadValidationRules), updateLead);
router.patch('/:id/status', validate(patchStatusRules), updateLeadStatus);
router.delete('/:id', deleteLead);

export default router;
