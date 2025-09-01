# Setup Guide for HR - SauceDemo Test Suite

## Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ installed on your machine
- Internet connection
- Git (optional, for cloning)

### Step 1: Install Dependencies
```bash
npm install
npx playwright install
```

### Step 2: Run the Test
```bash
npm test
```

### Step 3: View Results
```bash
npm run report
```

## What to Expect

### ✅ Success Case
- Test will run for 30-60 seconds
- You'll see console output showing each step
- Browser will open automatically
- Test will complete with "Order placed with 3 random items!"

### ⚠️ If Test Fails
- This is normal for first run
- Test will automatically retry once
- Check the HTML report for details
- Most failures are due to network timing

### 📊 Test Results
- **HTML Report**: Opens in browser showing detailed results
- **Screenshots**: Available if test fails
- **Videos**: Available if test fails
- **Console Output**: Shows real-time progress

## Troubleshooting

### Common Issues:
1. **"Test timeout"**: Normal on slow connections, test will retry
2. **"Element not found"**: Network issue, test will retry
3. **"Browser not found"**: Run `npx playwright install` again

### If Test Still Fails:
1. Check internet connection
2. Try running again: `npm test`
3. Check HTML report for specific errors
4. Contact candidate if issues persist

## Test Coverage
- ✅ Login to SauceDemo
- ✅ Select 3 random products
- ✅ Add items to cart
- ✅ Complete checkout process
- ✅ Verify order success
- ✅ Uses "Alrajeh" as last name

## Files Generated
- `playwright-report/` - HTML test results
- `test-results.json` - JSON test data
- Screenshots and videos (if failures)

---
**Note**: This test suite is designed to be robust across different environments. Occasional failures due to network timing are normal and expected.
