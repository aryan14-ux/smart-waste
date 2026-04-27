/**
 * AI System Test Suite
 * Tests the new SmartWaste AI Engine
 */

const aiService = require('./controllers/aiService');

// Test cases
const testCases = [
  { name: "plastic_bottle.jpg", expected: "recyclable" },
  { name: "banana_peel.jpg", expected: "organic" },
  { name: "old_battery.jpg", expected: "hazardous" },
  { name: "random_item.jpg", expected: "general" },
  { name: "cardboard_box.jpg", expected: "recyclable" },
  { name: "apple_core.jpg", expected: "organic" },
  { name: "paint_can.jpg", expected: "hazardous" },
  { name: "glass_jar.jpg", expected: "recyclable" },
  { name: "screenshot.png", expected: "general" },
  { name: "food_waste.jpg", expected: "organic" },
  { name: "aluminum_can.jpg", expected: "recyclable" },
  { name: "chemical_bottle.jpg", expected: "hazardous" },
];

console.log("🤖 SmartWaste AI Engine Test Suite\n");
console.log("=" .repeat(60));

let passed = 0;
let failed = 0;

for (const test of testCases) {
  const result = aiService.classifyWaste(test.name);
  const success = result.category === test.expected;
  
  if (success) {
    passed++;
    console.log(`✅ PASS: ${test.name}`);
    console.log(`   Category: ${result.category} | Confidence: ${result.confidence}% | Keywords: ${result.matchedKeywords.join(', ')}`);
  } else {
    failed++;
    console.log(`❌ FAIL: ${test.name}`);
    console.log(`   Expected: ${test.expected}, Got: ${result.category}`);
  }
  console.log();
}

console.log("=" .repeat(60));
console.log(`\n📊 Test Results: ${passed} passed, ${failed} failed out of ${testCases.length} tests`);
console.log(`Success Rate: ${Math.round((passed / testCases.length) * 100)}%\n`);

// Test explanation generation
console.log("🧠 Testing Explanations:\n");
for (let i = 0; i < 3; i++) {
  const result = aiService.classifyWaste(testCases[i].name);
  const explanation = aiService.generateExplanation(result);
  console.log(`${testCases[i].name}:`);
  console.log(`"${explanation}"\n`);
}
