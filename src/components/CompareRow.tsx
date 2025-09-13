'use client';

import Image from 'next/image';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { StarRating } from './StarRating';

interface CompareRowProps {
    products: Product[];
}

export function CompareRow({ products }: CompareRowProps) {
    const handleBuyClick = (affiliateUrl: string) => {
        window.open(affiliateUrl, '_blank', 'noopener,noreferrer');
    };

    if (products.length === 0) return null;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Comparison</h3>

            <div className="overflow-x-auto">
                <div className="min-w-full">
                    {/* Header Row */}
                    <div className="grid grid-cols-4 gap-4 mb-4 pb-4 border-b border-gray-200">
                        <div className="font-semibold text-gray-700">Product</div>
                        <div className="font-semibold text-gray-700">Price</div>
                        <div className="font-semibold text-gray-700">Rating</div>
                        <div className="font-semibold text-gray-700">Action</div>
                    </div>

                    {/* Product Rows */}
                    {products.map((product) => (
                        <div key={product.id} className="grid grid-cols-4 gap-4 py-4 border-b border-gray-100 last:border-b-0">
                            {/* Product Info */}
                            <div className="flex items-center gap-3">
                                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                                    <Image
                                        src={product.image}
                                        alt={product.title}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-medium text-gray-900 truncate">
                                        {product.title}
                                    </div>
                                    <div className="text-xs text-gray-500">{product.brand}</div>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="flex items-center">
                                <div className="text-lg font-bold text-gray-900">
                                    {formatPrice(product.priceInPaise)}
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center">
                                <StarRating rating={product.rating} size="sm" />
                                <span className="text-sm text-gray-600 ml-2">
                                    ({product.ratingCount.toLocaleString()})
                                </span>
                            </div>

                            {/* Action */}
                            <div className="flex items-center">
                                <button
                                    onClick={() => handleBuyClick(product.affiliateUrl)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center gap-2 text-sm"
                                >
                                    <ShoppingCart className="w-3 h-3" />
                                    Buy
                                    <ExternalLink className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
