import { expect } from "@playwright/test";

export async function verifyPageTitle(page, expectedTitle) {
  await expect(page).toHaveTitle(expectedTitle);
}

export async function verifyToBeVisible(locator) {
  await expect(locator).toBeVisible();
}

export async function verifyToBeEditable(locator) {
  await expect(locator).toBeEditable();
}