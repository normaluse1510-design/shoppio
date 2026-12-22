import { test } from 'node:test';
import assert from 'node:assert/strict';

// Mocking the environment for testing logic
const CATEGORIES = [
    { id: 'electronics', subCategories: ['Laptops', 'Phones'] }
];

const products = [
    { id: 1, category: 'electronics', subCategory: 'Laptops' },
    { id: 2, category: 'electronics', subCategory: 'Phones' },
    { id: 3, category: 'fashion', subCategory: 'Men' }
];

const ProductService = {
    getByCategory(category, subCategory) {
        let filtered = products;
        if (category && category !== 'all') filtered = filtered.filter(p => p.category === category);
        if (subCategory && subCategory !== 'all') filtered = filtered.filter(p => p.subCategory === subCategory);
        return filtered;
    },
    getSubCategories(category) {
        const cat = CATEGORIES.find(c => c.id === category);
        return cat ? cat.subCategories || [] : [];
    }
};

test('ProductService filters by sub-category', () => {
    const laptops = ProductService.getByCategory('electronics', 'Laptops');
    assert.strictEqual(laptops.length, 1);
    assert.strictEqual(laptops[0].id, 1);
});

test('ProductService returns correct sub-categories', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.deepStrictEqual(subs, ['Laptops', 'Phones']);
});