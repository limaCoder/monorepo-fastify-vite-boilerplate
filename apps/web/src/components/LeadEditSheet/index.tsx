import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from '@/i18n/hooks';
import type { Lead } from '@/models/lead';
import type { LeadEditSheetProps } from './types';
import { getLeadEditSchema, type LeadEditFormData } from './schema';
import { cn } from '@/lib/utils';
import { LeadsTypes } from '@/constants/leads-types';

export function LeadEditSheet({
  lead,
  isOpen,
  onClose,
  onSave,
  onConvertToOpportunity,
  isLoading,
}: LeadEditSheetProps) {
  const { t } = useTranslation();
  const leadEditSchema = getLeadEditSchema(t);
  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isValid, isDirty },
  } = useForm<LeadEditFormData>({
    resolver: zodResolver(leadEditSchema),
    mode: 'onChange',
  });

  const watchedValues = watch();

  useEffect(() => {
    if (lead) {
      reset({
        ...lead,
        score: lead.score || undefined,
      });
    }
  }, [lead, reset]);

  const onSubmit = (data: LeadEditFormData) => {
    const leadData: Lead = {
      ...data,
      id: String(lead?.id || data.id || ''),
      avatar: data.avatar || '',
      type: lead?.type || LeadsTypes.LEAD,
      score: typeof data.score === 'number' ? data.score : undefined,
    };
    onSave(leadData);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!lead) return null;

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent side="right" className="w-[320px] sm:w-[540px] overflow-y-scroll">
        <SheetHeader>
          <SheetTitle>{t('leadEditSheet.title')}</SheetTitle>
          <SheetDescription>{t('leadEditSheet.description')}</SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage
                src={watchedValues.avatar || '/placeholder.svg'}
                alt={watchedValues.name || ''}
              />
              <AvatarFallback>
                {(watchedValues.name || '')
                  .split(' ')
                  .map(n => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="mb-2">
                <Input
                  id="name"
                  placeholder={t('leadCreateSheet.placeholders.full_name')}
                  aria-label={t('leadCreateSheet.placeholders.full_name')}
                  {...register('name')}
                  className={cn(errors.name ? 'border-red-500' : '')}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <Input
                  id="position"
                  placeholder={t('leadCreateSheet.placeholders.position')}
                  aria-label={t('leadCreateSheet.placeholders.position')}
                  {...register('position')}
                  className={cn(errors.position ? 'border-red-500' : '')}
                />
                {errors.position && (
                  <p className="text-red-500 text-xs mt-1">{errors.position.message}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="company" className="text-sm font-medium mb-2 block">
                {t('leadCreateSheet.labels.company')}
              </label>
              <Input
                id="company"
                placeholder={t('leadCreateSheet.placeholders.company_name')}
                aria-label={t('leadCreateSheet.placeholders.company_name')}
                {...register('company')}
                className={cn(errors.company ? 'border-red-500' : '')}
              />
              {errors.company && (
                <p className="text-red-500 text-xs mt-1">{errors.company.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="project" className="text-sm font-medium mb-2 block">
                {t('leadCreateSheet.labels.project')}
              </label>
              <Input
                id="project"
                placeholder={t('leadCreateSheet.placeholders.project_name')}
                aria-label={t('leadCreateSheet.placeholders.project_name')}
                {...register('project')}
                className={cn(errors.project ? 'border-red-500' : '')}
              />
              {errors.project && (
                <p className="text-red-500 text-xs mt-1">{errors.project.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="text-sm font-medium mb-2 block">
                {t('leadCreateSheet.labels.email')}
              </label>
              <Input
                id="email"
                type="email"
                placeholder={t('leadCreateSheet.placeholders.email')}
                aria-label={t('leadCreateSheet.placeholders.email')}
                {...register('email')}
                className={cn(errors.email ? 'border-red-500' : '')}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-medium mb-2 block">
                {t('leadCreateSheet.labels.phone')}
              </label>
              <Input
                id="phone"
                placeholder={t('leadCreateSheet.placeholders.phone')}
                aria-label={t('leadCreateSheet.placeholders.phone')}
                {...register('phone')}
                className={cn(errors.phone ? 'border-red-500' : '')}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="channel" className="text-sm font-medium mb-2 block">
                {t('leadCreateSheet.labels.channel')}
              </label>
              <Input
                id="channel"
                placeholder={t('leadCreateSheet.placeholders.channel')}
                aria-label={t('leadCreateSheet.placeholders.channel')}
                {...register('channel')}
                className={cn(errors.channel ? 'border-red-500' : '')}
              />
              {errors.channel && (
                <p className="text-red-500 text-xs mt-1">{errors.channel.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="status" className="text-sm font-medium mb-2 block">
                {t('leadCreateSheet.labels.status')}
              </label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id="status"
                      className={cn('w-full', errors.status ? 'border-red-500' : '')}
                      aria-label={t('leadCreateSheet.placeholders.status')}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="New">
                        <Badge className="bg-gray-100 text-gray-800">
                          {t('searchAndFilters.status_filter_new')}
                        </Badge>
                      </SelectItem>
                      <SelectItem value="Contacted">
                        <Badge className="bg-blue-100 text-blue-800">
                          {t('searchAndFilters.status_filter_contacted')}
                        </Badge>
                      </SelectItem>
                      <SelectItem value="Qualified">
                        <Badge className="bg-green-100 text-green-800">
                          {t('searchAndFilters.status_filter_qualified')}
                        </Badge>
                      </SelectItem>
                      <SelectItem value="Unqualified">
                        <Badge className="bg-red-100 text-red-800">
                          {t('searchAndFilters.status_filter_unqualified')}
                        </Badge>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <p className="text-red-500 text-xs mt-1">{errors.status.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="score" className="text-sm font-medium mb-2 block">
              {t('leadCreateSheet.labels.score')}
            </label>
            <Input
              id="score"
              type="number"
              placeholder={t('leadCreateSheet.placeholders.score')}
              className={cn(errors.score ? 'border-red-500' : '')}
              aria-label={t('leadCreateSheet.placeholders.score')}
              {...register('score', { valueAsNumber: true })}
            />
            {errors.score && <p className="text-red-500 text-xs mt-1">{errors.score.message}</p>}
          </div>

          <div className="border-t pt-4">
            <Button
              type="button"
              className={cn(
                'w-full',
                watchedValues.status === 'Qualified'
                  ? 'bg-green-300 hover:bg-green-400 text-green-800'
                  : 'bg-gray-300 cursor-not-allowed',
              )}
              disabled={watchedValues.status !== 'Qualified' || isLoading}
              onClick={() => {
                if (watchedValues.status === 'Qualified' && lead && onConvertToOpportunity) {
                  const leadData: Lead = {
                    ...lead,
                    ...watchedValues,
                    id: String(lead?.id || watchedValues.id || ''),
                    avatar: watchedValues.avatar || '',
                    type: LeadsTypes.OPPORTUNITY,
                    score:
                      typeof watchedValues.score === 'number' ? watchedValues.score : undefined,
                  };
                  onConvertToOpportunity(leadData);
                }
              }}
              aria-label={t('leadEditSheet.buttons.convert')}
            >
              {t('leadEditSheet.buttons.convert')}
            </Button>
            {watchedValues.status !== 'Qualified' && (
              <p className="text-sm text-gray-500 mt-2 text-center">
                {t('leadEditSheet.messages.qualified_alert')}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
              disabled={isLoading}
              aria-label={t('leadCreateSheet.buttons.cancel')}
            >
              {t('leadCreateSheet.buttons.cancel')}
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={!isValid || !isDirty || isLoading}
              aria-label={t('leadEditSheet.buttons.save')}
            >
              {isLoading ? t('leadEditSheet.buttons.saving') : t('leadEditSheet.buttons.save')}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
