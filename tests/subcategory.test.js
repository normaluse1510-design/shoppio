import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import vm from 'vm';

// Load the service and constants
const constantsCode = fs.readFileSync('src/js/config/constants.js', 'utf8');
const productsCode = fs.readFileSync('src/js/data/products.js', 'utf8');
const serviceCode = fs.readFileSync('src/js/services/product.service.js', 'utf8');

const context = { 
    module: { exports: {} }, 
    console, 
    CATEGORIES: [
        { id: 'electronics', subcategories: ['Laptops', 'Phones', 'Headphones'] }
    ],
    products: [
        { id: 1, name: 'Headphone', category: 'electronics', subCategory: 'Headphones' },
        { id: 2, name: 'Laptop', category: 'electronics', subCategory: 'Laptops' }
    ]
};

// Execute code in context
vm.runInNewContext(constantsCode, context);
vm.runInNewContext(productsCode, context);
vm.runInNewContext(serviceCode, context);

const ProductService = context.module.exports;

test('ProductService should filter by sub-category', () => {
    const electronics = ProductService.getByCategory('electronics', 'Headphones');
    assert.ok(electronics.length > 0, 'Should return products for sub-category');
    electronics.forEach(p => {
        assert.strictEqual(p.subCategory, 'Headphones', 'Product should match sub-category');
    });
});

test('ProductService should return empty for invalid sub-category', () => {
    const result = ProductService.getByCategory('electronics', 'NonExistent');
    assert.strictEqual(result.length, 0, 'Should return empty array');
});

test('ProductService should return all products for category if sub-category is null', () => {
    const allElectronics = ProductService.getByCategory('electronics', null);
    const allElectronicsExplicit = ProductService.getByCategory('electronics');
    assert.ok(allElectronics.length > 0);
    assert.strictEqual(allElectronics.length, allElectronicsExplicit.length);
});
