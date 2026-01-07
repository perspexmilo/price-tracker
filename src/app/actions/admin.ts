'use server';

import { db } from '@/db';
import { products, variants } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';

export async function addProduct(name: string, category?: string) {
  try {
    const newProduct = await db
      .insert(products)
      .values({ name, category: category || null })
      .returning();

    revalidatePath('/admin');
    return { success: true, data: newProduct[0] };
  } catch (error) {
    console.error('Error adding product:', error);
    return { success: false, error: 'Failed to add product' };
  }
}

export async function addVariant(productId: number, name: string) {
  try {
    const newVariant = await db
      .insert(variants)
      .values({ productId, name })
      .returning();

    revalidatePath('/admin');
    return { success: true, data: newVariant[0] };
  } catch (error) {
    console.error('Error adding variant:', error);
    return { success: false, error: 'Failed to add variant' };
  }
}

export async function deleteProduct(id: number) {
  try {
    await db.delete(products).where(eq(products.id, id));
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error deleting product:', error);
    return { success: false, error: 'Failed to delete product' };
  }
}

export async function deleteVariant(id: number) {
  try {
    await db.delete(variants).where(eq(variants.id, id));
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error deleting variant:', error);
    return { success: false, error: 'Failed to delete variant' };
  }
}
