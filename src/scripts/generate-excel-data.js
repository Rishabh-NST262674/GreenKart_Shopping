const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

const data = {
  Products: [
    { SearchTerm: 'Tomato', ProductName: 'Tomato - 1 Kg', Quantity: 1, ExpectedPrice: 16 },
    { SearchTerm: 'Brocolli', ProductName: 'Brocolli - 1 Kg', Quantity: 1, ExpectedPrice: 120 },
    { SearchTerm: 'Mango', ProductName: 'Mango - 1 Kg', Quantity: 2, ExpectedPrice: 150 },
  ],
  Promo: [
    { PromoCode: 'rahulshettyacademy', ExpectedDiscount: '10%' },
    { PromoCode: 'INVALID', ExpectedDiscount: '0%' },
  ],
  Checkout: [
    { Country: 'India', AcceptTerms: 'true', ExpectedMessage: 'Thank you', PlaceOrderLabel: 'Place Order', ChooseCountryLabel: 'Choose Country', ProceedButtonLabel: 'Proceed' },
  ],
  Negative: [
    { InvalidSearch: 'xyz', InvalidPromo: '$$$', InvalidText: 'Sorry, no products matched your search!' },
  ],
};

const workbook = xlsx.utils.book_new();
for (const sheetName of Object.keys(data)) {
  const worksheet = xlsx.utils.json_to_sheet(data[sheetName]);
  xlsx.utils.book_append_sheet(workbook, worksheet, sheetName);
}

const filePath = path.resolve(__dirname, '../data/GreenKartTestData.xlsx');
if (!fs.existsSync(path.dirname(filePath))) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

xlsx.writeFile(workbook, filePath);
console.log(`Created ${filePath}`);
