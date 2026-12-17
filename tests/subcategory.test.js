import { test } from 'node:test';
import assert from 'node:assert/strict';

// Mocking the global environment for the service
const CATEGORIES = [
    { id: 'electronics', subCategories: ['Laptops', 'Phones', 'Headphones'] }
];
const products = [
    { id: 1, category: 'electronics', subCategory: 'Headphones' },
    { id: 2, category: 'electronics', subCategory: 'Laptops' }
];

const ProductService = {
    getAll() { return [...products]; },
    getByCategory(category, subCategory = null) {
        let filtered = products.filter(p => p.category === category);
        if (subCategory) filtered = filtered.filter(p => p.subCategory === subCategory);
        return filtered;
    },
    getSubCategories(category) {
        const cat = CATEGORIES.find(c => c.id === category);
        return cat ? cat.subCategories : [];
    }
};

test('ProductService filters by sub-category', () => {
    const results = ProductService.getByCategory('electronics', 'Headphones');
    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].id, 1);
});

test('ProductService returns correct sub-categories', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.deepStrictEqual(subs, ['Laptops', 'Phones', 'Headphones']);
});