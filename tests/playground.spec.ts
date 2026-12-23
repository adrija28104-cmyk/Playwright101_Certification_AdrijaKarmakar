import { expect, type Page } from '@playwright/test';
import { test } from './testmu-fixture';

const message = 'Welcome to TestMu AI';

async function openDemo(page: Page, name: string, urlPart: string): Promise<void> {
  await page.goto('', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name, exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp(urlPart));
}

test.describe('Playwright 101 playground scenarios', () => {
  test('TC-001: display a submitted message', async ({ page }) => {
    await openDemo(page, 'Simple Form Demo', 'simple-form-demo');
    await page.locator('input#user-message').fill(message);
    await page.getByRole('button', { name: 'Get Checked Value', exact: true }).click();
    await expect(page.locator('#message').first()).toHaveText(message);
  });

  test('TC-002: change the default 15 slider to 95', async ({ page }) => {
    await openDemo(page, 'Drag & Drop Sliders', 'drag-drop-range-sliders-demo');
    const section = page.locator('#slider3');
    const slider = section.locator('input[type="range"]');
    await expect(slider).toHaveValue('15');
    await slider.focus();
    await slider.press('End');
    for (let step = 0; step < 5; step += 1) {
      await slider.press('ArrowLeft');
    }
    await expect(slider).toHaveValue('95');
    await expect(section.locator('output')).toHaveText('95');
  });

  test('TC-003: validate and submit the input form', async ({ page, browserName }) => {
    await openDemo(page, 'Input Form Submit', 'input-form-demo');
    const form = page.locator('#seleniumform');
    const submit = form.getByRole('button', { name: 'Submit', exact: true });
    await submit.click();

    const name = form.locator('#name');
    const validationMessage = await name.evaluate((input: HTMLInputElement) => input.validationMessage);
    expect(validationMessage).not.toBe('');
    if (browserName === 'chromium') {
      expect(['Please fill in this field.', 'Please fill out this field.']).toContain(validationMessage);
    }

    const fields: Record<string, string> = {
      '#name': 'Alex Example',
      '#inputEmail4': 'alex.example+pw101@example.test',
      '#inputPassword4': 'ExampleOnly-101!',
      '#company': 'Example Quality Lab',
      '#websitename': 'https://example.test',
      '#inputCity': 'San Francisco',
      '#inputAddress1': '123 Automation Way',
      '#inputAddress2': 'Suite 101',
      '#inputState': 'California',
      '#inputZip': '94105',
    };
    for (const [selector, value] of Object.entries(fields)) {
      await form.locator(selector).fill(value);
    }
    const country = form.locator('select[name="country"]');
    await country.selectOption({ label: 'United States' });
    await expect(country.locator('option:checked')).toHaveText('United States');

    const invalid = await form.locator('input[required], select[required], textarea[required]').evaluateAll(
      (elements) => elements
        .filter((element) => !(element as HTMLInputElement).disabled && !(element as HTMLInputElement).checkValidity())
        .map((element) => element.getAttribute('name') || element.id),
    );
    expect(invalid).toEqual([]);
    await submit.click();
    await expect(page.getByText(/Thanks for contacting us,\s*we will get back to you shortly\.?/i).first()).toBeVisible();
  });
});
