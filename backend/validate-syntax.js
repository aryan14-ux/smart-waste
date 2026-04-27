// Syntax validation script
const fs = require('fs');
const path = require('path');

function validateSyntax(filePath) {
  try {
    require(path.resolve(filePath));
    return { valid: true, file: filePath };
  } catch (err) {
    return { valid: false, file: filePath, error: err.message };
  }
}

console.log('✅ Validating SmartWaste AI Module Syntax\n');

const files = [
  './controllers/aiService.js',
  './controllers/scanController.js'
];

let allValid = true;

for (const file of files) {
  try {
    const fullPath = path.join(__dirname, file);
    // Just check syntax by requiring
    require(fullPath);
    console.log(`✅ ${file} - Syntax OK`);
  } catch (err) {
    console.log(`❌ ${file} - ERROR: ${err.message}`);
    allValid = false;
  }
}

console.log('\n' + (allValid ? '✅ All modules valid!' : '❌ Some modules have errors'));
process.exit(allValid ? 0 : 1);
