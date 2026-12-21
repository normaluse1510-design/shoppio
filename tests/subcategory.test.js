import { test } from 'node:test';
import assert from 'node:assert/strict';

// Mocking the environment for the service
const products = [
    { id: 1, category: 'electronics', subCategory: 'smartphones' },
    { id: 2, category: 'electronics', subCategory: 'headphones' },
    { id: 3, category: 'fashion', subCategory: 'clothing' }
];
const SUB_CATEGORIES = { electronics: ['smartphones', 'headphones'], fashion: ['clothing'] };

const ProductService = {
    getAll() { return [...products]; },
    getByCategory(category, subCategory = null) {
        if (!category || category === 'all') return this.getAll();
        let filtered = products.filter(p => p.category === category);
        if (subCategory) filtered = filtered.filter(p => p.subCategory === subCategory);
        return filtered;
    },
    getSubCategories(category) { return SUB_CATEGORIES[category] || []; }
};

test('ProductService filters by sub-category', () => {
    const result = ProductService.getByCategory('electronics', 'smartphones');
    assert.strictEqual(result.length, 1);
    assert.strictEqual(result[0].id, 1);
});

test('ProductService returns empty for invalid sub-category', () => {
    const result = ProductService.getByCategory('electronics', 'nonexistent');
    assert.strictEqual(result.length, 0);
});

test('ProductService returns all for category if no sub-category', () => {
    const result = ProductService.getByCategory('electronics');
    assert.strictEqual(result.length, 2);
});