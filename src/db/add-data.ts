import { db, pool } from './index';
import { products, variants } from './schema';

async function addData() {
    console.log('Adding new products and variants...');

    // Example: Add a new product
    const newProduct = await db
        .insert(products)
        .values({
            name: 'Aluminium Sheet',  // Change this to your product name
            category: 'Metal',         // Change this to your category
        })
        .returning();

    console.log(`Added product: ${newProduct[0].name}`);

    // Example: Add variants for the new product
    await db.insert(variants).values([
        { productId: newProduct[0].id, name: '1mm thickness' },
        { productId: newProduct[0].id, name: '2mm thickness' },
        { productId: newProduct[0].id, name: '3mm thickness' },
    ]);

    console.log('Added variants!');
    await pool.end();
    process.exit(0);
}

addData().catch((err) => {
    console.error('Error adding data:', err);
    process.exit(1);
});
