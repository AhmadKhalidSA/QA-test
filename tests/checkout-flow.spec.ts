import { test, expect } from '@playwright/test';

test.describe('SauceDemo Automated Test Suite - Job Assignment', () => {
  test('User can select 3 random items and complete checkout successfully', async ({ page }) => {
    
    // Step 1: Go to SauceDemo and login
    console.log('🚀 Starting test - Navigating to SauceDemo...');
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000); // Wait 1 second to see the page
    
    // Login with standard user
    console.log('🔐 Logging in with standard_user...');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Verify we're on products page
    await expect(page.locator('.title')).toHaveText('Products');
    console.log('✅ Successfully logged in and on products page');
    await page.waitForTimeout(2000); // Wait 2 seconds to see products
    
    // Step 2: Select 3 random items
    console.log('🛒 Selecting 3 random products...');
    
    // Get all add-to-cart buttons upfront before any clicks
    const addToCartButtons = page.locator('button[data-test*="add-to-cart"]');
    await addToCartButtons.first().waitFor({ state: 'visible', timeout: 10000 });
    const totalButtons = await addToCartButtons.count();
    console.log(`📦 Found ${totalButtons} products available`);
    
    // Pick 3 random items
    const randomIndices: number[] = [];
    while (randomIndices.length < 3) {
      const randomIndex = Math.floor(Math.random() * totalButtons);
      if (!randomIndices.includes(randomIndex)) {
        randomIndices.push(randomIndex);
      }
    }
    
    console.log(`🎲 Selected random indices: ${randomIndices.join(', ')}`);
    
    // Get all button data-test attributes upfront
    const buttonSelectors: string[] = [];
    for (let i = 0; i < totalButtons; i++) {
      const button = addToCartButtons.nth(i);
      const dataTest = await button.getAttribute('data-test');
      buttonSelectors.push(dataTest || '');
    }
    
    // Add 3 random items to cart using the stored selectors
    for (let i = 0; i < randomIndices.length; i++) {
      const index = randomIndices[i];
      const buttonSelector = buttonSelectors[index];
      console.log(`➕ Adding product ${i + 1}/3 (index: ${index}) to cart...`);
      console.log(`   Button selector: ${buttonSelector}`);
      
      try {
        // Click the specific button by its data-test attribute
        await page.locator(`[data-test="${buttonSelector}"]`).click();
        
        // Wait for cart badge to update
        await page.waitForTimeout(2000);
        
        // Verify cart badge updates
        const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        await cartBadge.waitFor({ state: 'visible', timeout: 10000 });
        const badgeText = await cartBadge.textContent();
        console.log(`   Cart badge now shows: ${badgeText}`);
        
        // Verify the badge shows the correct number
        const expectedCount = (i + 1).toString();
        if (badgeText !== expectedCount) {
          console.log(`   ⚠️ Expected ${expectedCount}, got ${badgeText} - waiting longer...`);
          await page.waitForTimeout(3000);
          const retryBadgeText = await cartBadge.textContent();
          console.log(`   After waiting, badge shows: ${retryBadgeText}`);
        }
      } catch (error) {
        console.log(`   ❌ Error adding product ${i + 1}: ${error.message}`);
        // Continue with next product
      }
    }
    
    // Verify cart badge shows 3 items
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
    console.log('✅ Successfully added 3 items to cart');
    await page.waitForTimeout(2000); // Wait 2 seconds to see final cart state
    
    // Step 3: Go to cart
    console.log('🛒 Navigating to cart page...');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/.*cart/);
    await page.waitForTimeout(2000); // Wait to see cart page
    
    // Verify we have 3 items in cart
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(3);
    console.log('✅ Cart page shows 3 items');
    
    // Step 4: Proceed to checkout
    console.log('💳 Proceeding to checkout...');
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/.*checkout-step-one/);
    await page.waitForTimeout(2000); // Wait to see checkout form
    
    // Step 5: Fill checkout information
    console.log('📝 Filling checkout information...');
    await page.locator('[data-test="firstName"]').fill('Ahmad');
    await page.locator('[data-test="lastName"]').fill('Alrajeh');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.waitForTimeout(1000); // Wait to see filled form
    await page.locator('[data-test="continue"]').click();
    
    // Step 6: Review order on overview page
    await expect(page).toHaveURL(/.*checkout-step-two/);
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    console.log('✅ On checkout overview page');
    await page.waitForTimeout(2000); // Wait to see overview
    
    // Verify we still have 3 items
    const overviewItems = page.locator('.cart_item');
    await expect(overviewItems).toHaveCount(3);
    console.log('✅ Overview shows 3 items');
    
    // Step 7: Finish the order
    console.log('🏁 Finishing the order...');
    await page.locator('[data-test="finish"]').click();
    
    // Step 8: Verify successful completion
    await expect(page).toHaveURL(/.*checkout-complete/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="complete-text"]')).toContainText('Your order has been dispatched');
    console.log('✅ Order completed successfully!');
    await page.waitForTimeout(3000); // Wait 3 seconds to see success page
    
    console.log('🎉 Test completed successfully - Order placed!');
  });
});

