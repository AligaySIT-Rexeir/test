const UserReviews = (() => {
    const STORAGE_KEY = 'foodie_user_reviews';

    function getAll() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        } catch {
            return {};
        }
    }

    function getForItem(itemId) {
        return getAll()[itemId] || [];
    }

    function addReview(itemId, review) {
        const all = getAll();
        if (!all[itemId]) all[itemId] = [];
        all[itemId].unshift({
            ...review,
            id: Date.now(),
            date: new Date().toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        return all[itemId];
    }

    function getAverageRating(itemId) {
        const reviews = getForItem(itemId);
        if (!reviews.length) return null;
        const sum = reviews.reduce((acc