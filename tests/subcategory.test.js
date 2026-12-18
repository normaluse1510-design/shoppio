import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';

const constantsCode = fs.readFileSync('src/js/config/constants.js', 'utf8');
const productsCode = fs.readFileSync('src/js/data/products.js', 'utf8');
const serviceCode = fs.readFileSync('src/js/services/product.service.js', 'utf8');

const context = vm.createContext({ 
    module: { exports: {} }, 
    console,
    CATEGORIES: []
});

// Run in a way that avoids re-declaring constants if they exist
vm.runInContext(constantsCode, context);
vm.runInContext(productsCode, context);
vm.runInContext(serviceCode, context);

const ProductService = context.ProductService;

test('ProductService should filter by sub-category', () => {
    const electronics = ProductService.getByCategory('electronics', 'headphones');
    assert.ok(electronics.length > 0);
    assert.ok(electronics.every(p => p.subCategory === 'headphones'));
});

test('ProductService should return sub-categories for a category', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.deepEqual(subs, ['headphones', 'smartwatches', 'phones']);
});