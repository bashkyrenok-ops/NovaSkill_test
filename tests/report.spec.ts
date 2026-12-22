import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("./");
});

test("all supplied monthly observations update KPIs and selected chart month", async ({
  page,
}) => {
  const speed = page.getByRole("region", {
    name: "Скорость обработки",
    exact: true,
  });
  const responseTime = await speed.innerText();
  for (const [name, warm, hot] of [
    ["Июнь", 92, 9],
    ["Июль", 127, 14],
    ["Август", 176, 18],
  ] as const) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect(page.getByTestId("warm-kpi")).toHaveText(String(warm));
    await expect(page.getByTestId("hot-kpi")).toHaveText(String(hot));
    await expect(speed).toHaveText(responseTime, { useInnerText: true });
    await expect(
      page.getByRole("img", { name: /Контактов и заявок/ }),
    ).toHaveAttribute("aria-label", new RegExp(`Выбран ${name}`));
    await expect(
      page.getByRole("button", { name, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
  }
});

test("funnel switches complete cohorts without changing the source denominator", async ({
  page,
}) => {
  await page
    .getByRole("button", { name: "Горячие заявки", exact: true })
    .click();
  for (const [i, value] of [100, 82, 61, 43].entries())
    await expect(page.getByTestId(`funnel-value-${i}`)).toHaveText(
      String(value),
    );
  await expect(page.getByTestId("funnel-conversion")).toHaveText("43%");
  await page
    .getByRole("button", { name: "Тёплые контакты", exact: true })
    .click();
  await expect(page.getByTestId("funnel-conversion")).toHaveText("7%");
  await expect(page.getByTestId("funnel-value-0")).toHaveText("100");
});

test("scenario controls recalculate all statuses, bounds and reset", async ({
  page,
}) => {
  await page.getByRole("button", { name: "6 в смене дефицит" }).click();
  await expect(page.getByTestId("capacity-status")).toHaveText("Дефицит");
  await expect(page.getByTestId("hours-per-person")).toHaveText("8,00");
  await expect(page.getByTestId("utilization")).toHaveText("114,3%");
  await expect(page.getByTestId("capacity-message")).toContainText(
    "Не хватает 6",
  );
  await page.getByRole("button", { name: "9 в смене с запасом" }).click();
  await expect(page.getByTestId("capacity-status")).toHaveText("Резерв");
  await expect(page.getByTestId("hours-per-person")).toHaveText("5,33");
  await expect(page.getByTestId("utilization")).toHaveText("76,2%");
  await page.getByRole("button", { name: "Сбросить сценарий" }).click();
  await expect(page.getByTestId("manager-count")).toHaveText("7");
  await expect(page.getByTestId("capacity-status")).toHaveText("Баланс");
  const slider = page.getByRole("slider", { name: "Менеджеров в смене" });
  await slider.focus();
  await slider.press("Home");
  await expect(page.getByTestId("manager-count")).toHaveText("2");
  await expect(
    page.getByRole("button", { name: "Уменьшить число менеджеров" }),
  ).toBeDisabled();
  await slider.press("End");
  await expect(page.getByTestId("manager-count")).toHaveText("14");
  await expect(
    page.getByRole("button", { name: "Увеличить число менеджеров" }),
  ).toBeDisabled();
});

test("recommendation opens through main action and works from keyboard", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: /^Рекомендация$/ });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Показать рекомендацию" }).click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("heading", { name: "12 человек в команде" }),
  ).toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.press("Space");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByText("экономия и окупаемость пока не подтверждены", {
      exact: false,
    }),
  ).toBeVisible();
});

test("historical period does not silently scale the current staffing assumption", async ({
  page,
}) => {
  await page.getByRole("button", { name: "6 в смене дефицит" }).click();
  const before = await page.getByTestId("scenario-result").innerText();
  await page.getByRole("button", { name: "Июнь", exact: true }).click();
  await expect(page.getByTestId("scenario-result")).toHaveText(before, {
    useInnerText: true,
  });
});

test("renders without errors or page overflow at relevant widths", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Собственный отдел продаж",
  );
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  expect(
    await page.evaluate(() => document.fonts.check('14px "Manrope Variable"')),
  ).toBe(true);
  expect(errors).toEqual([]);
});

test("reduced motion disables transitions while preserving interactions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Показать рекомендацию" }).click();
  await expect(
    page.getByRole("button", { name: /^Рекомендация$/ }),
  ).toHaveAttribute("aria-expanded", "true");
  const duration = await page
    .locator(".accordion-panel")
    .evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(duration).toBe("0s");
});
