'use server';

import { db } from '@/db';
import { products, variants, priceChanges } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function getProducts() {
    try {
        const allProducts = await db.select().from(products).orderBy(products.name);
        return { success: true, data: allProducts };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { success: false, error: 'Failed to fetch products' };
    }
}

export async function getVariants(productId: number) {
    try {
        const allVariants = await db
            .select()
            .from(variants)
            .where(eq(variants.productId, productId))
            .orderBy(variants.name);
        return { success: true, data: allVariants };
    } catch (error) {
        console.error('Error fetching variants:', error);
        return { success: false, error: 'Failed to fetch variants' };
    }
}

export async function getOldPrice(productId: number, variantId: number) {
    try {
        const latestPrice = await db
            .select()
            .from(priceChanges)
            .where(eq(priceChanges.productId, productId))
            .where(eq(priceChanges.variantId, variantId))
            .orderBy(desc(priceChanges.effectiveDate))
            .limit(1);

        if (latestPrice.length === 0) {
            return { success: true, data: null };
        }

        return {
            success: true,
            data: {
                price: parseFloat(latestPrice[0].newPrice || '0'),
                lastUpdated: latestPrice[0].effectiveDate,
            },
        };
    } catch (error) {
        console.error('Error fetching old price:', error);
        return { success: false, error: 'Failed to fetch old price' };
    }
}
