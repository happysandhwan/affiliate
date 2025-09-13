'use client';

import { Star } from 'lucide-react';

interface StarRatingProps {
    rating: number;
    size?: 'sm' | 'md' | 'lg';
    showCount?: boolean;
    count?: number;
}

export function StarRating({ rating, size = 'md', showCount = false, count }: StarRatingProps) {
    const sizeClasses = {
        sm: 'w-3 h-3',
        md: 'w-4 h-4',
        lg: 'w-5 h-5'
    };

    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars.push(
            <Star
                key={i}
                className={`${sizeClasses[size]} fill-yellow-400 text-yellow-400`}
            />
        );
    }

    // Half star
    if (hasHalfStar) {
        stars.push(
            <div key="half" className="relative">
                <Star className={`${sizeClasses[size]} text-gray-300`} />
                <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
                    <Star className={`${sizeClasses[size]} fill-yellow-400 text-yellow-400`} />
                </div>
            </div>
        );
    }

    // Empty stars
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars.push(
            <Star
                key={`empty-${i}`}
                className={`${sizeClasses[size]} text-gray-300`}
            />
        );
    }

    return (
        <div className="flex items-center gap-1">
            <div className="flex">{stars}</div>
            {showCount && count && (
                <span className="text-sm text-gray-600 ml-1">
                    ({count.toLocaleString()})
                </span>
            )}
        </div>
    );
}
