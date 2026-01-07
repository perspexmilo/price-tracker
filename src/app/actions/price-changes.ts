'use server';

import { db } from '@/db';
import { priceChanges } from '@/db/schema';
import { revalidatePath } from 'next/cache';

export interface PriceChangeInput {
    productId: number;
    variantId: number;
    oldPrice: number;
    percentageChange: number;
    newPrice: number;
    effectiveDate: string;
    supplier?: string;
    notes?: string;
}

export async function savePriceChanges(entries: PriceChangeInput[]) {
    try {
        if (entries.length === 0) {
            return { success: false, error: 'No entries to save' };
        }

        // Insert all entries
        await db.insert(priceChanges).values(
            entries.map((entry) => ({
                productId: entry.productId,
                variantId: entry.variantId,
                oldPrice: entry.oldPrice.toString(),
                percentageChange: entry.percentageChange.toString(),
                newPrice: entry.newPrice.toString(),
                effectiveDate: entry.effectiveDate,
                supplier: entry.supplier || null,
                notes: entry.notes || null,
            }))
        );

        // Revalidate the home page to show updated recent activity
        revalidatePath('/');

        return {
            success: true,
            insertedCount: entries.length,
        };
    } catch (error) {
        console.error('Error saving price changes:', error);
        return {
            success: false,
            error: 'Failed to save price changes',
        };
    }
}
