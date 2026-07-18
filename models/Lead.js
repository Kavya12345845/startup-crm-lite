import mongoose from 'mongoose';

/**
 * Lead Schema definition for Startup CRM Lite
 * Defines fields, validation, compound index requirements, and virtual properties for Leads.
 */
const leadSchema = new mongoose.Schema(
  {
    /** Full name of the lead contact */
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    /** Company name associated with the lead */
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
    },
    /** Lead email address, validated with regex format */
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      validate: {
        validator: function (v) {
          return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v);
        },
        message: 'Email must be a valid email address',
      },
    },
    /** Contact phone number, optional */
    phone: {
      type: String,
      trim: true,
    },
    /** Current status of the lead in sales pipeline */
    status: {
      type: String,
      enum: {
        values: ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won', 'Lost'],
        message: 'Status must be one of: New, Contacted, Meeting Scheduled, Proposal Sent, Won, Lost',
      },
      default: 'New',
      required: true,
    },
    /** Origin channel of the lead */
    source: {
      type: String,
      enum: {
        values: ['Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Other'],
        message: 'Source must be one of: Website, Referral, LinkedIn, Cold Call, Email Campaign, Other',
      },
      default: 'Website',
      required: true,
    },
    /** Custom remarks or details, max 1000 characters */
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
    /** Estimated or actual deal value, defaults to 0 */
    value: {
      type: Number,
      default: 0,
    },
    /** Timestamp when the lead status moved to 'Contacted' */
    contactedAt: {
      type: Date,
    },
    /** Timestamp when the lead status moved to 'Meeting Scheduled' */
    meetingAt: {
      type: Date,
    },
    /** Timestamp when the lead status moved to 'Proposal Sent' */
    proposalAt: {
      type: Date,
    },
    /** Timestamp when the lead status moved to 'Won' */
    wonAt: {
      type: Date,
    },
    /** Reference to User model who created/owns this lead */
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Lead must have an owner'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true }, // Ensure virtual fields are included in output
    toObject: { virtuals: true },
  }
);

// Indexes for query optimization
leadSchema.index({ owner: 1, status: 1 });           // Pipeline status filters
leadSchema.index({ owner: 1, createdAt: -1 });       // Paginated listing sorted by date (most common query)
leadSchema.index({ owner: 1, source: 1 });           // Source breakdown aggregation
leadSchema.index({ owner: 1, name: 1 });             // Name search
leadSchema.index({ email: 1 });                       // Quick lookup by email
leadSchema.index({ owner: 1, createdAt: 1, status: 1 }); // Monthly stats aggregation

/**
 * Virtual property 'age' returning the number of days since creation.
 * Calculated dynamically.
 */
leadSchema.virtual('age').get(function () {
  if (!this.createdAt) return 0;
  const diffTime = Math.abs(new Date() - this.createdAt);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

const Lead = mongoose.model('Lead', leadSchema);

export { leadSchema };
export default Lead;
