import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Load dependencies
const constants = fs.readFileSync('src/js/config/constants.js', 'utf8');
const productsData = fs.readFileSync('src/js/data/products.js', 'utf8');
const productService = fs.readFileSync('src/js/services/product.service.js', 'utf8');

// Prepare context
const context = {
    module: { exports: {} },
    console,
    // Mock global variables
    SUB_CATEGORIES: { electronics: ['smartphones', 'headphones', 'smartwatches'] },
    products: []
};

// Execute scripts in order
vm.runInNewContext(constants, context);
vm.runInNewContext(productsData, context);
vm.runInNewContext(productService, context);

const ProductService = context.module.exports;

test('ProductService.getByCategory should filter by category and sub-category', () => {
    const electronics = ProductService.getByCategory('electronics');
    assert.ok(electronics.length > 0);
    assert.ok(electronics.every(p => p.category === 'electronics'));

    const headphones = ProductService.getByCategory('electronics', 'headphones');
    assert.ok(headphones.length > 0);
    assert.ok(headphones.every(p => p.category === 'electronics' && p.subCategory === 'headphones'));
});

test('ProductService.getSubCategories should return correct sub-categories', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.ok(Array.isArray(subs));
    assert.strictEqual(subs.length, 3);
    assert.ok(subs.includes('smartphones'));
    
    const empty = ProductService.getSubCategories('books');
    assert.ok(Array.isArray(empty));
    assert.strictEqual(empty.length, 0);
});
