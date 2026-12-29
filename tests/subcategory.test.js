import { test } from 'node:test';
import assert from 'node:assert/strict';
import ProductService from '../src/js/services/product.service.js';
import { CATEGORIES } from '../src/js/config/constants.js';

test('ProductService.getByCategory filters by category and subcategory', () => {
    const electronics = ProductService.getByCategory('electronics');
    assert(electronics.length > 0);
    
    const headphones = ProductService.getByCategory('electronics', 'Headphones');
    assert(headphones.length > 0);
    assert(headphones.every(p => p.subCategory === 'Headphones'));
});

test('ProductService.getSubCategories returns correct list', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.deepEqual(subs, ['Laptops', 'Phones', 'Headphones']);
});