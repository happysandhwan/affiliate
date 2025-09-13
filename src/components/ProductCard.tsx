'use client';

import Image from 'next/image';
import { ExternalLink, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { StarRating } from './StarRating';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const handleBuyClick = () => {
        window.open(product.affiliateUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100/50 overflow-hidden hover:scale-105 hover:-translate-y-2">
            {/* Image Container */}
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {product.badges && product.badges.length > 0 && (
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {product.badges.map((badge, index) => (
                            <span
                                key={index}
                                className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg backdrop-blur-sm"
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Brand */}
                <div className="text-sm text-gray-500 mb-2 font-medium">{product.brand}</div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 mb-3 line-clamp-2 leading-tight text-lg group-hover:text-blue-600 transition-colors">
                    {product.title}
                </h3>

                {/* Rating */}
                <div className="mb-4">
                    <StarRating
                        rating={product.rating}
                        showCount={true}
                        count={product.ratingCount}
                        size="sm"
                    />
                </div>

                {/* Key Specs */}
                <div className="mb-6">
                    <ul className="text-sm text-gray-600 space-y-2">
                        {Object.entries(product.specs).slice(0, 3).map(([key, value]) => (
                            <li key={key} className="flex justify-between items-center">
                                <span className="font-semibold text-gray-700">{key}:</span>
                                <span className="text-gray-600">{value}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Price */}
                <div className="mb-6">
                    <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {formatPrice(product.priceInPaise)}
                    </div>
                </div>

                {/* Buy Button */}
                <button
                    onClick={handleBuyClick}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:scale-105 group/btn"
                >
                    <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    <span>Buy Now</span>
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
}
