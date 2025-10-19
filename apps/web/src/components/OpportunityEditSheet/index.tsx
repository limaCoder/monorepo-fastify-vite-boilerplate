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
import type { OpportunityEditSheetProps } from './types';
import { getOpportunityEditSchema, type OpportunityEditFormData } from './schema';
import { getOpportunityStageColor } from '@/utils/get-opportunity-stage-color';
import { formatCurrencyBRL } from '@/utils/format-currency';
import { cn } from '@/lib/utils';
import { LeadsTypes } from '@/constants/leads-types';

export function OpportunityEditSheet({
  opportunity,
  isOpen,
  onClose,
  onSave,
  isLoading,
}: OpportunityEditSheetProps) {
  const { t } = useTranslation();
  const opportunityEditSchema = getOpportunityEditSchema(t);
  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isValid, isDirty },
  } = useForm<OpportunityEditFormData>({
    resolver: zodResolver(opportunityEditSchema),
    mode: 'onChange',
  });

  const watchedValues = watch();

  useEffect(() => {
    if (opportunity) {
      reset({
        ...opportunity,
        amount: opportunity.amount || 0,
        stage: opportunity.stage || 'Prospecting',
      });
    }
  }, [opportunity, reset]);

  const onSubmit = (data: OpportunityEditFormData) => {
    const opportunityData: Lead = {
      ...data,
      id: String(opportunity?.id || data.id || ''),
      avatar: data.avatar || '',
      type: LeadsTypes.OPPORTUNITY,
      amount: typeof data.amount === 'number' ? data.amount : 0,
      stage: data.stage,
    };
    onSave(opportunityData);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!opportunity) return null;

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent side="right" className="w-[320px] sm:w-[540px] overflow-y-scroll">
        <SheetHeader>
          <SheetTitle>{t('opportunityEditSheet.title')}</SheetTitle>
          <SheetDescription>{t('opportunityEditSheet.description')}</SheetDescription>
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
                <h3 className="text-lg font-semibold">{watchedValues.name}</h3>
                <p className="text-sm text-muted-foreground">{watchedValues.company}</p>
              </div>
              <div className="flex gap-2 items-center">
                {watchedValues.stage && (
                  <Badge className={getOpportunityStageColor(watchedValues.stage)}>
                    {watchedValues.stage}
                  </Badge>
                )}
                <span className="text-sm font-medium text-green-600">
                  {formatCurrencyBRL(watchedValues.amount || 0)}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.name')}
              </label>
              <Input
                id="name"
                placeholder={t('opportunityEditSheet.placeholders.full_name')}
                aria-label={t('opportunityEditSheet.placeholders.full_name')}
                {...register('name')}
                className={cn(errors.name ? 'border-red-500' : '')}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.company')}
              </label>
              <Input
                id="company"
                placeholder={t('opportunityEditSheet.placeholders.company_name')}
                aria-label={t('opportunityEditSheet.placeholders.company_name')}
                {...register('company')}
                className={cn(errors.company ? 'border-red-500' : '')}
              />
              {errors.company && <p className="text-sm text-red-500">{errors.company.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="position" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.position')}
              </label>
              <Input
                id="position"
                placeholder={t('opportunityEditSheet.placeholders.position')}
                aria-label={t('opportunityEditSheet.placeholders.position')}
                {...register('position')}
                className={cn(errors.position ? 'border-red-500' : '')}
              />
              {errors.position && <p className="text-sm text-red-500">{errors.position.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.email')}
              </label>
              <Input
                id="email"
                type="email"
                placeholder={t('opportunityEditSheet.placeholders.email')}
                aria-label={t('opportunityEditSheet.placeholders.email')}
                {...register('email')}
                className={cn(errors.email ? 'border-red-500' : '')}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.phone')}
              </label>
              <Input
                id="phone"
                placeholder={t('opportunityEditSheet.placeholders.phone')}
                aria-label={t('opportunityEditSheet.placeholders.phone')}
                {...register('phone')}
                className={cn(errors.phone ? 'border-red-500' : '')}
              />
              {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="channel" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.channel')}
              </label>
              <Input
                id="channel"
                placeholder={t('opportunityEditSheet.placeholders.channel')}
                aria-label={t('opportunityEditSheet.placeholders.channel')}
                {...register('channel')}
                className={cn(errors.channel ? 'border-red-500' : '')}
              />
              {errors.channel && <p className="text-sm text-red-500">{errors.channel.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="project" className="text-sm font-medium">
              {t('opportunityEditSheet.labels.project')}
            </label>
            <Input
              id="project"
              placeholder={t('opportunityEditSheet.placeholders.project_description')}
              aria-label={t('opportunityEditSheet.placeholders.project_description')}
              {...register('project')}
              className={cn(errors.project ? 'border-red-500' : '')}
            />
            {errors.project && <p className="text-sm text-red-500">{errors.project.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="stage" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.stage')}
              </label>
              <Controller
                name="stage"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id="stage"
                      className={cn('w-full', errors.stage ? 'border-red-500' : '')}
                      aria-label={t('opportunityEditSheet.placeholders.stage')}
                    >
                      <SelectValue
                        placeholder={t('opportunityEditSheet.placeholders.select_stage')}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Prospecting">
                        {t('opportunityStages.prospecting')}
                      </SelectItem>
                      <SelectItem value="Qualification">
                        {t('opportunityStages.qualification')}
                      </SelectItem>
                      <SelectItem value="Proposal">{t('opportunityStages.proposal')}</SelectItem>
                      <SelectItem value="Negotiation">
                        {t('opportunityStages.negotiation')}
                      </SelectItem>
                      <SelectItem value="Closed Won">
                        {t('opportunityStages.closed_won')}
                      </SelectItem>
                      <SelectItem value="Closed Lost">
                        {t('opportunityStages.closed_lost')}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.stage && <p className="text-sm text-red-500">{errors.stage.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="amount" className="text-sm font-medium">
                {t('opportunityEditSheet.labels.amount')}
              </label>
              <Input
                id="amount"
                type="number"
                placeholder={t('opportunityEditSheet.placeholders.amount')}
                min="0"
                step="0.01"
                aria-label={t('opportunityEditSheet.placeholders.amount')}
                {...register('amount', { valueAsNumber: true })}
                className={cn(errors.amount ? 'border-red-500' : '')}
              />
              {errors.amount && <p className="text-sm text-red-500">{errors.amount.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              {t('opportunityEditSheet.buttons.cancel')}
            </Button>
            <Button
              type="submit"
              disabled={!isValid || !isDirty || isLoading}
              className="min-w-[120px]"
              aria-label={t('opportunityEditSheet.buttons.save')}
            >
              {isLoading
                ? t('opportunityEditSheet.buttons.saving')
                : t('opportunityEditSheet.buttons.save')}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
