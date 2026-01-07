import { db } from '@/db';
import { products, variants } from '@/db/schema';
import { AdminPanel } from '@/components/admin-panel';
import Link from 'next/link';

export default async function AdminPage() {
    const allProducts = await db.select().from(products).orderBy(products.name);
    const allVariants = await db.select().from(variants);

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold">Admin Panel</h1>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary">
                    ← Back to Dashboard
                </Link>
            </div>
            <AdminPanel products={allProducts} variants={allVariants} />
        </div>
    );
}
