import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';
import vm from 'vm';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Mock environment
const context = {
    products: [
        { id: 1, category: 'electronics', subCategory: 'Headphones' },
        { id: 2, category: 'electronics', subCategory: 'Laptops' },
        { id: 3, category: 'fashion', subCategory: 'Clothing' }
    ],
    CATEGORIES: [
        { id: 'electronics', subCategories: ['Headphones', 'Laptops'] }
    ],
    module: { exports: {} }
};

const serviceCode = fs.readFileSync(`${__dirname}/../src/js/services/product.service.js`, 'utf8');
vm.runInNewContext(serviceCode, context);
const ProductService = context.module.exports;

test('ProductService.getByCategory filters by subcategory', () => {
    const results = ProductService.getByCategory('electronics', 'Headphones');
    assert.strictEqual(results.length, 1);
    assert.strictEqual(results[0].id, 1);
});

test('ProductService.getSubCategories returns correct list', () => {
    const subs = ProductService.getSubCategories('electronics');
    assert.deepStrictEqual(subs, ['Headphones', 'Laptops']);
});