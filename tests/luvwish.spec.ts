 import{ test, expect } from '@playwright/test';

test('luvwish homepage should open successfully', async ({ page }) => {
  await page.goto('https://www.luvwish.in/');

  await expect(page).toHaveTitle('Luvwish');
});

test('Homepage should display the word "pain relief"', async ({ page }) => {
  await page.goto('https://www.luvwish.in/');

  await expect(page.getByText('Pain relief', { exact: false }).first()
  ).toBeVisible();
});
test('Product details page should open', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/collections/all-product'
  );

  await expect(page.getByRole('heading', {
      name: /100% Cotton XL Sanitary Pads/i
    }).first()
  ).toBeVisible();
});

test('Product page should display product details', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/products/luvwish-sanitary-pads-100-cotton-soft-pads'
  );

  await expect(
    page.getByRole('button', { name: /Add to cart/i })
  ).toBeVisible();
});


test.skip('Search should find a product successfully', async ({ page }) => {
  await page.goto('https://www.luvwish.in/');

  await page.getByRole('link', {
    name: /search/i
  }).first().click();

  const searchBox = page.getByPlaceholder(/search/i).first();

  await expect(searchBox).toBeVisible();

  await searchBox.fill('sanitary pads');
  await searchBox.press('Enter');

  await expect(
    page.getByText(/sanitary pads/i).first()
  ).toBeVisible();
});


test('Product page should display the correct price', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/products/luvwish-sanitary-pads-100-cotton-soft-pads'
  );

  await expect(
    page.getByText('Rs. 299.00', { exact: true }).first()
  ).toBeVisible();
});


test('Product quantity should increase when plus is clicked', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/products/luvwish-sanitary-pads-100-cotton-soft-pads'
  );

  const increaseButton = page.getByRole('button', {
    name: /Increase quantity/i
  });

  await expect(increaseButton).toBeVisible();

  await increaseButton.click();

  await expect(
    page.getByRole('spinbutton').first()
  ).toHaveValue('2');
});


test('Product quantity should decrease when minus is clicked', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/products/luvwish-sanitary-pads-100-cotton-soft-pads'
  );

  const increaseButton = page.getByRole('button', {
    name: /Increase quantity/i
  });

  const decreaseButton = page.getByRole('button', {
    name: /Decrease quantity/i
  });

  await increaseButton.click();

  await decreaseButton.click();

  await expect(
    page.getByRole('spinbutton').first()
  ).toHaveValue('1');
});

test('Product image should be visible', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/products/luvwish-sanitary-pads-100-cotton-soft-pads'
  );

  await expect(
    page.locator('img').first()
  ).toBeVisible();
});


test('Product quantity should not go below one', async ({ page }) => {
  await page.goto(
    'https://www.luvwish.in/products/luvwish-sanitary-pads-100-cotton-soft-pads'
  );

  const decreaseButton = page.getByRole('button', {
    name: /Decrease quantity/i
  });

  await expect(decreaseButton).toBeVisible();

  await expect(decreaseButton).toHaveClass(/disabled/);

  await expect(
    page.getByRole('spinbutton').first()
  ).toHaveValue('1');
});

test('Product listing should display the expected product', async ({ page }) => {
  await page.goto('https://www.luvwish.in/collections/all-product');

  await expect(
    page.getByText(/100% Cotton XL Sanitary Pads/i).first()
  ).toBeVisible();
});
