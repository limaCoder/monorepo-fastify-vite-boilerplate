import type { OpportunityStage } from '@/models/lead';

export function getOpportunityStageColor(stage: OpportunityStage): string {
  const stageColors = {
    Prospecting: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    Qualification: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
    Proposal: 'bg-orange-100 text-orange-800 hover:bg-orange-200',
    Negotiation: 'bg-purple-100 text-purple-800 hover:bg-purple-200',
    'Closed Won': 'bg-green-100 text-green-800 hover:bg-green-200',
    'Closed Lost': 'bg-red-100 text-red-800 hover:bg-red-200',
  };

  return stageColors[stage as keyof typeof stageColors] || 'bg-gray-100 text-gray-800';
}
