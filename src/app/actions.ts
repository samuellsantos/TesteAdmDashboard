'use server';

import { generateInsights } from '@/ai/flows/generate-insights';

export async function getInsightsAction(dataSummary: string) {
  try {
    const { insights } = await generateInsights({ dataSummary });
    return { insights };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate insights. Please try again.' };
  }
}
