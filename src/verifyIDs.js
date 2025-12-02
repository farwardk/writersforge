import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Read poeticDevices.json
const devicesPath = path.join(__dirname, 'data', 'poeticDevices.json');
const devices = JSON.parse(fs.readFileSync(devicesPath, 'utf8'));
const deviceIds = new Set(devices.map(d => d.id));

console.log(`Loaded ${devices.length} devices from JSON.`);

// 2. Extract IDs from usePoeticAnalysis.js
const hookPath = path.join(__dirname, 'hooks', 'usePoeticAnalysis.js');
const hookContent = fs.readFileSync(hookPath, 'utf8');

// Regex to find addResult('id', ...) calls
const idRegex = /addResult\(['"]([^'"]+)['"]/g;
let match;
const usedIds = new Set();

while ((match = idRegex.exec(hookContent)) !== null) {
    usedIds.add(match[1]);
}

console.log(`Found ${usedIds.size} IDs used in hook:`, [...usedIds]);

// 3. Check for mismatches
const missingInJson = [...usedIds].filter(id => !deviceIds.has(id));

if (missingInJson.length > 0) {
    console.error('❌ ERROR: The following IDs are used in the hook but NOT found in poeticDevices.json:');
    missingInJson.forEach(id => console.error(`   - ${id}`));
    process.exit(1);
} else {
    console.log('✅ SUCCESS: All IDs used in the hook exist in poeticDevices.json.');
}

// 4. Check for unused devices
const unusedInHook = [...deviceIds].filter(id => !usedIds.has(id));
if (unusedInHook.length > 0) {
    console.log('⚠️  WARNING: The following devices are in JSON but NOT detected by the hook (yet):');
    unusedInHook.forEach(id => console.log(`   - ${id}`));
}
