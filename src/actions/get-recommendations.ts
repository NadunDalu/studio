'use server';

import { personalizedProductRecommendations, PersonalizedProductRecommendationsOutput } from '@/ai/flows/personalized-product-recommendations';
import { z } from 'zod';

const FormSchema = z.object({
  history: z.array(z.string()),
  purchases: z.array(z.string()),
});

export type RecommendationState = {
  recommendations?: PersonalizedProductRecommendationsOutput;
  error?: string;
  message?: string;
};

export async function getRecommendations(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  try {
    const validatedFields = FormSchema.safeParse({
      history: formData.getAll('history'),
      purchases: formData.getAll('purchases'),
    });

    if (!validatedFields.success) {
      return {
        error: 'Invalid input.',
      };
    }
    
    const { history, purchases } = validatedFields.data;

    if (history.length === 0 && purchases.length === 0) {
        return {
            message: "Please select at least one item from your history or past purchases."
        }
    }

    const recommendations = await personalizedProductRecommendations({
      browsingHistory: history,
      pastPurchases: purchases,
    });

    return { recommendations };
  } catch (e) {
    console.error(e);
    return {
      error: 'Failed to get recommendations. Please try again.',
    };
  }
}
