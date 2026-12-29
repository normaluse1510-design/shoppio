import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import vm from 'node:vm';

const constants = fs.readFileSync('src/js/config/constants.js', 'utf8');
const productsData = fs.readFileSync('src/js/data/products.js', 'utf8');
const service = fs.readFileSync('src/js/services/product.service.js', 'utf8');

const context = { 
    module: {},
    console,
    products: [],
    CATEGORIES: []
};

vm.runInNewContext(constants, context);
vm.runInNewContext(productsData, context);
vm.runInNewContext(service, context);

// Manually attach to context if not exported correctly
const ProductService = context.ProductService || context.module.exports;

test('ProductService should filter by subcategory', () => {
    const results = ProductService.getByCategory('electronics', 'Headphones');
    assert.ok(results.length > 0);
    assert.ok(results.every(p => p.subCategory === 'Headphones'));
});

test('ProductService should return subcategories for a category', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.ok(Array.isArray(subs));
});