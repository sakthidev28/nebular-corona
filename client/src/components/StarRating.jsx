import { Star } from 'lucide-react';

const StarRating = ({ rating, onRate, size = 'md', interactive = false }) => {
    const sizes = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-6 h-6' };
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={!interactive}
                    onClick={() => interactive && onRate?.(star)}
                    className={`${interactive ? 'cursor-pointer hover:scale-125' : 'cursor-default'} transition-transform`}
                >
                    <Star
                        className={`${sizes[size]} ?{star <= rating ? 'fill-amber-400 text-amber-400' : 'text-dark-400'
                            }`}
                    />
                </button>
            ))}
        </div>
    );
};

export default StarRating;

