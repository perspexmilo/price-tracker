import { db, pool } from './index';
import { products, variants } from './schema';

async function seed() {
    console.log('Seeding database...');

    // Insert sample products
    const insertedProducts = await db
        .insert(products)
        .values([
            { name: 'Clear Perspex', category: 'Acrylic' },
            { name: 'MDF Sheet', category: 'Wood' },
            { name: 'Plywood', category: 'Wood' },
        ])
        .returning();

    console.log(`Inserted ${insertedProducts.length} products`);

    // Insert sample variants
    await db.insert(variants).values([
        { productId: insertedProducts[0].id, name: '3mm thickness' },
        { productId: insertedProducts[0].id, name: '5mm thickness' },
        { productId: insertedProducts[0].id, name: '10mm thickness' },
        { productId: insertedProducts[1].id, name: '12mm standard' },
        { productId: insertedProducts[1].id, name: '18mm standard' },
        { productId: insertedProducts[2].id, name: '12mm birch' },
        { productId: insertedProducts[2].id, name: '18mm birch' },
    ]);

    console.log('Seeding completed!');
    await pool.end();
    process.exit(0);
}

seed().catch((err) => {
    console.error('Seeding failed!');
    console.error(err);
    process.exit(1);
});
