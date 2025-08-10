import zod from 'zod';
import { TOUR_STATUS_TYPES } from '../utils/tourRequestTypes.js';

export const tourRequestSchema = zod.object({
  propertyId: zod.string({
    required_error: 'Property ID is required',
    invalid_type_error: 'Property ID must be a string UUID'
  }).uuid(),

  fullName: zod.string({
    required_error: 'Full name is required',
    invalid_type_error: 'Full name must be a string'
  }).min(3, 'Full name must be at least 3 characters'),

  email: zod.string({
    required_error: 'Email is required',
    invalid_type_error: 'Email must be a valid string'
  }).email('Invalid email address'),

  phone: zod.string({
    invalid_type_error: 'Phone must be a string'
  }).optional(),

  preferredDate: zod.string({
    required_error: 'Preferred date is required',
    invalid_type_error: 'Preferred date must be a string in YYYY-MM-DD format'
  }).regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),

  preferredTime: zod.string({
    required_error: 'Preferred time is required',
    invalid_type_error: 'Preferred time must be a string in HH:MM format'
  }).regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Time must be in HH:MM format'),

  userId: zod.string().uuid({
    required_error: 'User ID is required',
    invalid_type_error: 'User ID must be a valid UUID'
  }),

  status: zod.enum(...Object.values(TOUR_STATUS_TYPES)).optional()
});
