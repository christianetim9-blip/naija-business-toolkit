import test from 'node:test';import assert from 'node:assert';
import {normalizeNigerianPhone,isValidNigerianPhone,formatNaira,parseWhatsAppOrder} from '../src/index.js';
test('phone',()=>{assert.equal(normalizeNigerianPhone('08031234567'),'+2348031234567');assert.equal(isValidNigerianPhone('08031234567'),true);assert.equal(isValidNigerianPhone('123'),false)});
test('naira',()=>assert.equal(formatNaira(1500),'₦1,500.00'));
test('order',()=>{const o=parseWhatsAppOrder('2 x Rice @ 1500\n1 x Chicken @ 3000');assert.equal(o.items.length,2);assert.equal(o.total,6000)});
