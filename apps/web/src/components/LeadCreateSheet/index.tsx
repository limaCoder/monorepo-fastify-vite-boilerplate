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
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from '@/i18n/hooks';
import type { Lead } from '@/models/lead';
import type { LeadCreateSheetProps } from './types';
import { getLeadCreateSchema, type LeadCreateFormData } from './schema';
import { cn } from '@/lib/utils';
import { LeadsTypes } from '@/constants/leads-types';

export function LeadCreateSheet({ isOpen, onClose, onSave, isLoading }: LeadCreateSheetProps) {
  const { t } = useTranslation();
  const leadCreateSchema = getLeadCreateSchema(t);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isValid },
  } = useForm<LeadCreateFormData>({
    resolver: zodResolver(leadCreateSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      company: '',
      position: '',
      project: '',
      email: '',
      phone: '',
      channel: '',
      status: 'New',
      avatar: '',
      score: undefined,
    },
  });

  const watchedValues = watch();

  const onSubmit = (data: LeadCreateFormData) => {
    const leadData: Omit<Lead, 'id'> = {
      ...data,
      avatar: data.avatar || '',
      type: LeadsTypes.LEAD,
      score: typeof data.score === 'number' ? data.score : undefined,
      leadId: `lead-${Date.now()}`,
    };
    onSave(leadData);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent side="right" className="w-[320px] sm:w-[540px] overflow-y-scroll">
        <SheetHeader>
          <SheetTitle>{t('leadCreateSheet.title')}</SheetTitle>
          <SheetDescription>{t('leadCreateSheet.description')}</SheetDescription>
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
                {...register('company')}
                aria-label={t('leadCreateSheet.placeholders.company_name')}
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
                {...register('project')}
                aria-label={t('leadCreateSheet.placeholders.project_name')}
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
                      aria-label={t('leadCreateSheet.placeholders.status')}
                      className={cn('w-full', errors.status ? 'border-red-500' : '')}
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
              aria-label={t('leadCreateSheet.placeholders.score')}
              {...register('score', { valueAsNumber: true })}
              className={cn(errors.score ? 'border-red-500' : '')}
            />
            {errors.score && <p className="text-red-500 text-xs mt-1">{errors.score.message}</p>}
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
              disabled={!isValid || isLoading}
              aria-label={t('leadCreateSheet.buttons.create')}
            >
              {isLoading
                ? t('leadCreateSheet.buttons.creating')
                : t('leadCreateSheet.buttons.create')}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
