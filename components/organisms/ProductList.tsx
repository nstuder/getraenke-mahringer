import Product from '../molecules/Product';
import Image from 'next/image';

interface ProductData {
    id: string;
    name: string;
    category: string;
    quantity: string | null;
    brand: string | null;
    description?: string | null;
}

interface ProductListProps {
    products: ProductData[];
    categoryImages?: Record<string, string>;
}

export default function ProductList({products, categoryImages}: ProductListProps) {
    // Cluster products by category
    const categories = Array.from(new Set(products.map(p => p.category)));

    return (
        <div className="space-y-5">
            {categories.map(category => (
                <>
                    <h2 className="text-4xl font-bold text-darkblue mt-2 md:mt-12 mb-5 md:mb-10 md:container md:mx-auto">
                        {category}
                    </h2>
                    <section key={category} className="relative overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8">
                        {categoryImages && categoryImages[category] && (
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={categoryImages[category]}
                                    alt={category}
                                    fill
                                    className="object-cover mt-0"
                                />
                                <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"/>
                            </div>
                        )}
                        <div className="relative z-10 py-4 md:py-8 px-2 sm:px-4 lg:px-6">
                            <div className="max-w-7xl mx-auto">
                                <div
                                    className="columns-1 md:columns-2 lg:columns-3 gap-0 space-y-0 bg-white/60 rounded-lg p-2 sm:p-4 shadow-sm">
                                    {products
                                        .filter(p => p.category === category)
                                        .map(product => (
                                            <div key={product.id} className="break-inside-avoid mb-0">
                                                <Product
                                                    name={product.name}
                                                    verkaufsmenge={product.quantity || ''}
                                                    marke={product.brand || ''}
                                                    beschreibung={product.description || ''}
                                                />
                                            </div>
                                        ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            ))}
        </div>
    );
}
