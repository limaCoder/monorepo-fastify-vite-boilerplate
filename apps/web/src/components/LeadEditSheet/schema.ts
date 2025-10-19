import { z } from 'zod';
import type { TFunction } from 'i18next';

export const getLeadEditSchema = (t: TFunction) =>
  z.object({
    id: z.string().optional(),
    name: z.string().min(2, t('validation.name_min')).max(100, t('validation.name_max')),
    company: z.string().min(2, t('validation.company_min')).max(100, t('validation.company_max')),
    position: z
      .string()
      .min(2, t('validation.position_min'))
      .max(100, t('validation.position_max')),
    project: z.string().min(2, t('validation.project_min')).max(200, t('validation.project_max')),
    email: z.string().email(t('validation.email_format')).max(100, t('validation.email_max')),
    phone: z
      .string()
      .min(10, t('validation.phone_min'))
      .max(20, t('validation.phone_max'))
      .regex(/^[\d\s\-()+ ]+$/, t('validation.phone_regex')),
    channel: z.string().min(2, t('validation.channel_min')).max(50, t('validation.channel_max')),
    status: z.enum(['New', 'Contacted', 'Qualified', 'Unqualified']).optional(),
    avatar: z.string().optional(),
    score: z
      .number()
      .min(0, t('validation.score_min'))
      .max(100, t('validation.score_max'))
      .optional(),
    leadId: z.string().optional(),
  });

export type LeadEditFormData = z.infer<ReturnType<typeof getLeadEditSchema>>;
