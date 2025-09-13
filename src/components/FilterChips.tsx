'use client';


interface FilterChipsProps {
    filters: {
        category: string;
        brand: string;
        merchant: string;
        minPrice: number;
        maxPrice: number;
        minRating: number;
    };
    onFilterChange: (key: string, value: string | number) => void;
    onClearFilters: () => void;
    categories: string[];
    brands: string[];
    merchants: string[];
}

export function FilterChips({
    filters,
    onFilterChange,
    onClearFilters,
    categories,
    brands,
    merchants
}: FilterChipsProps) {
    const hasActiveFilters =
        filters.category !== 'All' ||
        filters.brand !== 'All' ||
        filters.merchant !== 'All' ||
        filters.minRating > 0;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-wrap items-center gap-4 mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                {hasActiveFilters && (
                    <button
                        onClick={onClearFilters}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                        Clear all
                    </button>
                )}
            </div>

            <div className="space-y-4">
                {/* Category Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => onFilterChange('category', category)}
                                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${filters.category === category
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Brand Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                    <div className="flex flex-wrap gap-2">
                        {brands.map((brand) => (
                            <button
                                key={brand}
                                onClick={() => onFilterChange('brand', brand)}
                                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${filters.brand === brand
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {brand}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Merchant Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Merchant</label>
                    <div className="flex flex-wrap gap-2">
                        {merchants.map((merchant) => (
                            <button
                                key={merchant}
                                onClick={() => onFilterChange('merchant', merchant)}
                                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${filters.merchant === merchant
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {merchant}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Rating Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                    <div className="flex flex-wrap gap-2">
                        {[0, 4, 4.5].map((rating) => (
                            <button
                                key={rating}
                                onClick={() => onFilterChange('minRating', rating)}
                                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${filters.minRating === rating
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {rating === 0 ? 'Any' : `${rating}+ stars`}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Price Range */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <input
                                type="range"
                                min="0"
                                max="200000"
                                step="1000"
                                value={filters.minPrice}
                                onChange={(e) => onFilterChange('minPrice', parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                        <div className="text-sm text-gray-600 min-w-0">
                            ₹{filters.minPrice.toLocaleString()} - ₹{filters.maxPrice.toLocaleString()}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
