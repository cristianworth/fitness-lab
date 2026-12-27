import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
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

test('search input stays visible and clearable when catalog shrinks to 8 or fewer items', async ({
  context,
  page,
}) => {
  const demoState = JSON.parse(
    await readFile(resolve('public/demo/fitness-lab-demo.json'), 'utf8'),
  );
  const smallBackup = {
    ...demoState,
    foods: demoState.foods
      .filter((item: { name: string }) => !item.name.includes('Feij'))
      .slice(0, 2),
    meals: [],
    exercises: demoState.exercises.slice(0, 2),
    routines: [],
    sessions: [],
  };

  await page.goto('/');
  await page
    .getByRole('button', { name: 'Experimentar demonstra\u00e7\u00e3o', exact: true })
    .click();
  await page
    .getByRole('navigation', { name: 'Navega\u00e7\u00e3o principal' })
    .getByRole('button', { name: 'Alimenta\u00e7\u00e3o', exact: true })
    .click();

  const foodSearch = page.getByLabel('Buscar alimento');
  await foodSearch.fill('FEIJAO');
  const food = page.getByRole('combobox', { name: 'Alimento', exact: true });
  await expect(food.locator('option')).toHaveCount(2);

  const secondPage = await context.newPage();
  await secondPage.goto('/');
  await secondPage
    .getByRole('button', { name: 'Experimentar demonstra\u00e7\u00e3o', exact: true })
    .click();
  await secondPage
    .getByRole('navigation', { name: 'Navega\u00e7\u00e3o principal' })
    .getByRole('button', { name: 'Seus dados', exact: true })
    .click();
  await secondPage.getByLabel('Selecionar arquivo de backup', { exact: true }).setInputFiles({
    name: 'small-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(smallBackup)),
  });
  const confirmation = secondPage.getByRole('region', {
    name: 'Confirmar restaura\u00e7\u00e3o',
    exact: true,
  });
  await confirmation
    .getByRole('button', { name: 'Substituir dados e restaurar', exact: true })
    .click();
  await expect(confirmation).toHaveCount(0);
  await secondPage.close();

  await expect(food.locator('option')).toHaveCount(1);
  await expect(foodSearch).toBeVisible();
  await expect(foodSearch).toHaveValue('FEIJAO');
  await foodSearch.fill('');
  await expect(foodSearch).toHaveCount(0);
  await expect(food.locator('option')).toHaveCount(3);
});
