import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'fs';
import { runInNewContext } from 'node:vm';

const productsData = readFileSync('src/js/data/products.js', 'utf8');
const constantsData = readFileSync('src/js/config/constants.js', 'utf8');
const serviceData = readFileSync('src/js/services/product.service.js', 'utf8');

const context = { 
    module: { exports: {} },
    console,
    products: []
};

runInNewContext(productsData, context);
runInNewContext(constantsData, context);
runInNewContext(serviceData, context);

const ProductService = context.ProductService || context.module.exports;

test('ProductService filters by category and sub-category', () => {
    const electronics = ProductService.getByCategory('electronics', 'headphones');
    assert.ok(electronics.length > 0);
    electronics.forEach(p => {
        assert.strictEqual(p.category, 'electronics');
        assert.strictEqual(p.subCategory, 'headphones');
    });

    const allElectronics = ProductService.getByCategory('electronics', 'all');
    assert.ok(allElectronics.length > electronics.length);
});

test('ProductService filter method supports subCategory', () => {
    const filtered = ProductService.filter({ category: 'fashion', subCategory: 'backpacks' });
    assert.ok(filtered.length > 0);
    filtered.forEach(p => {
        assert.strictEqual(p.category, 'fashion');
        assert.strictEqual(p.subCategory, 'backpacks');
    });
});