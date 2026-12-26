# Naija Business Toolkit

[![npm version](https://img.shields.io/npm/v/naija-business-toolkit.svg)](https://www.npmjs.com/package/naija-business-toolkit)

Small, dependency-free JavaScript utilities for Nigerian small businesses building automations (Zapier, Make, n8n) and chatbots.

## Install
```bash
npm install naija-business-toolkit
```

## Usage
```js
import { normalizeNigerianPhone, formatNaira, parseWhatsAppOrder } from 'naija-business-toolkit';

normalizeNigerianPhone('08031234567'); // '+2348031234567'
formatNaira(1500); // '₦1,500.00'
parseWhatsAppOrder('2 x Rice @ 1500\n1 x Chicken @ 3000');
// { items: [...], total: 6000, totalFormatted: '₦6,000.00' }
```

## Why
Nigerian businesses take orders on WhatsApp and pay by transfer. These helpers handle the boring, error-prone parts: phone formats, naira amounts, and order messages.

## Contributing
Issues and pull requests welcome. Run tests with `npm test`.

## Licence
MIT
