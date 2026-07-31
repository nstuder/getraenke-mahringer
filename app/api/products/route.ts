import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { products } from '@/schema/products';

export async function GET() {
  try {
    const allProducts = await db.select().from(products);
    
    // Return products directly using database field names
    const formattedProducts = allProducts.map(p => ({
      id: p.id.toString(),
      name: p.name,
      category: p.category,
      quantity: p.quantity,
      brand: p.brand,
      description: p.description
    }));

    return NextResponse.json(formattedProducts);
  } catch (error) {
    console.error('Error loading products from DB:', error);
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}
