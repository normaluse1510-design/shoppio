import { test } from 'node:test';
import assert from 'node:assert/strict';

// Mocking the environment
const products = [
    { id: 1, category: 'electronics', subCategory: 'Headphones' },
    { id: 2, category: 'electronics', subCategory: 'Phones' },
    { id: 3, category: 'fashion', subCategory: 'Clothing' }
];

const ProductService = {
    filter(filters) {
        let filtered = [...products];
        if (filters.category && filters.category !== 'all') {
            filtered = filtered.filter(p => p.category === filters.category);
            if (filters.subCategory) {
                filtered = filtered.filter(p => p.subCategory === filters.subCategory);
            }
        }
        return filtered;
    }
};

test('ProductService filters by category and subcategory', () => {
    const results = ProductService.filter({ category: 'electronics', subCategory: 'Headphones' });
    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].id, 1);
});

test('ProductService filters by category only', () => {
    const results = ProductService.filter({ category: 'electronics' });
    assert.strictEqual(results.length, 2);
});