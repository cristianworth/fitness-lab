import { expect, test } from '@playwright/test';

test('diary navigation and native selectors support search', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('button', { name: 'Experimentar demonstra\u00e7\u00e3o', exact: true })
    .click();
  await page
    .getByRole('navigation', { name: 'Navega\u00e7\u00e3o principal' })
    .getByRole('button', { name: 'Alimenta\u00e7\u00e3o', exact: true })
    .click();
  const date = page.getByLabel('Data do di\u00e1rio alimentar');
  await date.fill('2024-03-01');
  await page.getByRole('button', { name: 'Dia anterior' }).click();
  await expect(date).toHaveValue('2024-02-29');
  await page.getByRole('button', { name: 'Pr\u00f3ximo dia' }).click();
  await expect(date).toHaveValue('2024-03-01');
  await page.locator('#main').getByRole('button', { name: 'Hoje', exact: true }).click();
  await expect(date).toHaveValue('2026-10-17');
  await expect(
    page.locator('#main').getByRole('button', { name: 'Hoje', exact: true }),
  ).toHaveCount(0);
  const food = page.getByRole('combobox', { name: 'Alimento', exact: true });
  await page.getByLabel('Buscar alimento').fill('FEIJAO');
  await expect(food.locator('option')).toHaveCount(2);
  await food.selectOption('demo-food-taco-561');
  await page.getByLabel('Buscar alimento').fill('brocolis');
  await expect(food).toHaveValue('demo-food-taco-561');
  await expect(food.locator('option')).toHaveCount(3);
  await page
    .getByRole('navigation', { name: 'Navega\u00e7\u00e3o principal' })
    .getByRole('button', { name: 'Treinos', exact: true })
    .click();
  await page.getByRole('button', { name: 'Rotinas', exact: true }).click();
  await page.getByRole('button', { name: 'Nova rotina', exact: true }).click();
  await page.getByLabel('Buscar exerc\u00edcio').fill('ELEVACAO');
  const exercise = page.getByRole('combobox', { name: 'Adicionar exerc\u00edcio', exact: true });
  await expect(exercise.locator('option')).toHaveCount(2);
  await exercise.selectOption('demo-exercise-hip');
  await expect(page.locator('.routine-editor-list strong')).toHaveText(
    'Eleva\u00e7\u00e3o p\u00e9lvica com barra',
  );
});
