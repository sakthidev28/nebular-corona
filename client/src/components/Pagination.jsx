import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, pages, onPageChange }) => {
    if (pages <= 1) return null;

    const getPageNumbers = () => {
        const delta = 2;
        const range = [];
        for (let i = Math.max(2, page - delta); i <= Math.min(pages - 1, page + delta); i++) {
            range.push(i);
        }
        if (page - delta > 2) range.unshift('...');
        if (page + delta < pages - 1) range.push('...');
        range.unshift(1);
        if (pages > 1) range.push(pages);
        return range;
    };

    return (
        <div className="flex items-center justify-center gap-1 mt-8">
            <button
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1}
                className="p-2 rounded-lg bg-dark-700 border border-dark-500 text-dark-200 hover:text-white hover:border-primary-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
                <ChevronLeft className="w-4 h-4" />
            </button>
            {getPageNumbers().map((p, i) =>
                p === '...' ? (
                    <span key={`dots-${i}`} className="px-2 text-dark-300">...</span>
                ) : (
                    <button
                        key={p}
                        onClick={() => onPageChange(p)}
                        className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ?{p === page
                                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                                : 'bg-dark-700 border border-dark-500 text-dark-200 hover:border-primary-500 hover:text-white'
                            }`}
                    >
                        {p}
                    </button>
                )
            )}
            <button
                onClick={() => onPageChange(page + 1)}
                disabled={page === pages}
                className="p-2 rounded-lg bg-dark-700 border border-dark-500 text-dark-200 hover:text-white hover:border-primary-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
                <ChevronRight className="w-4 h-4" />
            </button>
        </div>
    );
};

export default Pagination;

