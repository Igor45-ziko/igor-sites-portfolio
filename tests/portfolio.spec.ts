import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import config from "../site.config.json" with { type: "json" };
import manifest from "../works-manifest.json" with { type: "json" };

const widths = [360, 390, 768, 1024, 1440, 1920];
async function ready(page: Page) {
  await page.locator("h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
}
for (const width of widths)
  test(`Портфолио: адаптив ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
    });
    await page.goto("./");
    await ready(page);
    expect(
      await page
        .locator(".hero-copy")
        .evaluate((e) => e.getBoundingClientRect().right),
    ).toBeLessThanOrEqual(width);
    for (const id of [
      "for-whom",
      "works",
      "services",
      "formats",
      "process",
      "about",
      "faq",
      "contacts",
    ]) {
      await page.locator("#" + id).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate(
            (e: HTMLImageElement) => e.complete && e.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    if (width < 1000) {
      await page.getByRole("button", { name: "Открыть меню" }).click();
      await page
        .getByRole("dialog")
        .getByRole("link", { name: /Работы/ })
        .click();
      await expect(page.getByRole("dialog")).not.toBeVisible();
      await expect(page).toHaveURL(/#works$/);
    }
    await page.locator("#faq summary").first().click();
    await expect(page.locator("#faq details").first()).toHaveAttribute(
      "open",
      "",
    );
    expect(errors).toEqual([]);
  });

test("Фильтры и раскрытие проекта; все ссылки ведут на сайты", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.locator(".work-card")).toHaveCount(6);
  await page.getByRole("button", { name: "Мастера и производство 02" }).click();
  await expect(page.locator(".work-card")).toHaveCount(2);
  await expect(page.locator(".works-grid")).toContainText("МАРИЯ ОРЛОВА");
  await page.getByRole("button", { name: "Сервисы и услуги 04" }).click();
  await expect(page.locator(".work-card")).toHaveCount(4);
  await page.getByRole("button", { name: "Все работы 06" }).click();
  await expect(page.locator(".work-card")).toHaveCount(6);
  await page.locator(".work-card summary").first().click();
  await expect(
    page.locator(".work-card details").first().locator("p"),
  ).toBeVisible();
  for (const work of manifest) {
    const card = page
      .locator(".work-card")
      .filter({
        has: page.getByRole("heading", { name: work.title, exact: true }),
      });
    const link = card.getByRole("link", {
      name: "Посмотреть сайт",
      exact: true,
    });
    await expect(link).toHaveAttribute(
      "href",
      `${config.base}works/${work.slug}/`,
    );
    const response = await page.request.get((await link.getAttribute("href"))!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/html");
    expect(await response.text()).toContain(`works/${work.slug}/assets/`);
  }
});

test("Карточка открывает отдельный работающий сайт в новой вкладке", async ({
  page,
}) => {
  await page.goto("./");
  const popupPromise = page.waitForEvent("popup");
  await page
    .locator(".work-card")
    .first()
    .getByRole("link", { name: "Посмотреть сайт", exact: true })
    .click();
  const popup = await popupPromise;
  await ready(popup);
  await expect(popup).toHaveTitle(/СВОЙ СРЕЗ/i);
  await expect(popup).toHaveURL(/\/works\/svoi-srez\/$/);
  await expect(page).toHaveTitle(/Игорь/);
});

test("Только подтверждённые контакты и цена; mailto открывает письмо", async ({
  page,
}) => {
  await page.goto("./");
  const link = page
    .locator("#contacts")
    .getByRole("link", { name: /^Написать/ });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAttribute("href", "mailto:bugor781@gmail.com");
  await expect(link).toContainText("bugor781@gmail.com");
  await expect(
    page.locator(
      '#contacts a[href*="t.me"], #contacts a[href*="vk.com"], #contacts a[href*="max.ru"]',
    ),
  ).toHaveCount(0);
  await expect(page.locator("#formats")).toContainText(
    "Обсуждается после ознакомления с задачей",
  );
  await expect(page.locator("#formats")).not.toContainText("₽");
  await expect(page.locator(".portfolio-note")).toContainText(
    "не клиентские заказы",
  );
  await expect(page.locator(".portfolio-note")).toContainText(
    "ничего не отправляют",
  );
});

test("Меню: Tab, Shift+Tab, Escape, возврат фокуса и resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const opener = page.getByRole("button", { name: "Открыть меню" });
  await opener.click();
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Закрыть окно" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: /Контакты/ })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await opener.click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(dialog).not.toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe(
    "hidden",
  );
});

test("Описание задачи: выбор формата, валидация, копирование без отправки", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./");
  const requests: string[] = [];
  page.on("request", (r) => {
    if (["fetch", "xhr"].includes(r.resourceType()) || r.method() !== "GET")
      requests.push(r.url());
  });
  await page.getByRole("button", { name: "Обсудить каталог" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByLabel("Какой сайт нужен")).toHaveValue("catalog");
  await dialog.getByRole("button", { name: "Скопировать описание" }).click();
  await expect(dialog.locator("#brief-error")).toBeVisible();
  await expect(dialog.getByRole("textbox")).toBeFocused();
  await dialog
    .getByRole("textbox")
    .fill("Нужен каталог мебели для небольшой мастерской.");
  await dialog.getByRole("button", { name: "Скопировать описание" }).click();
  await expect(dialog.getByRole("status")).toContainText(
    "Текст в буфере обмена",
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "Формат: Сайт с каталогом.",
  );
  await expect(
    dialog.getByRole("link", { name: "Открыть письмо" }),
  ).toHaveAttribute("href", /mailto:bugor781@gmail.com\?subject=.*&body=/);
  expect(requests).toEqual([]);
  expect(
    await page.evaluate(() => localStorage.length + sessionStorage.length),
  ).toBe(0);
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Обсудить каталог" }),
  ).toBeFocused();
});

test("Отказ clipboard показывает текст для ручного копирования", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Denied")) },
      configurable: true,
    });
  });
  await page.goto("./");
  await page
    .getByRole("button", { name: "Помочь сформулировать задачу" })
    .click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("textbox").fill("Нужен сайт для частного мастера.");
  await dialog.getByRole("button", { name: "Скопировать описание" }).click();
  await expect(dialog.getByRole("status")).toContainText(
    "Автоматическое копирование недоступно",
  );
  await expect(dialog.getByLabel("Текст для ручного копирования")).toHaveValue(
    /Нужен сайт для частного мастера/,
  );
  await expect(
    dialog.getByLabel("Текст для ручного копирования"),
  ).toBeFocused();
});

test("FAQ с клавиатуры, якоря и reduced motion", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#faq details")).toHaveCount(8);
  for (const item of await page.locator("#faq details").all()) {
    await item.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(item).toHaveAttribute("open", "");
    await expect(item.locator("p")).toBeVisible();
  }
  await expect(page.locator("#faq details[open]")).toHaveCount(1);
  expect(
    await page
      .locator('a[href^="#"]')
      .evaluateAll(
        (links) =>
          links.filter(
            (a) => !document.getElementById(a.getAttribute("href")!.slice(1)),
          ).length,
      ),
  ).toBe(0);
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  await expect(page.locator(".will-reveal")).toHaveCount(0);
});

for (const width of [390, 1440])
  test(`Доступность портфолио и диалогов ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("./");
    await ready(page);
    const scan = async () => {
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
      ).toEqual([]);
    };
    await scan();
    await page.getByRole("button", { name: "Обсудить лендинг" }).click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "Скопировать описание" })
      .click();
    await scan();
    await page.keyboard.press("Escape");
    if (width < 1000) {
      await page.getByRole("button", { name: "Открыть меню" }).click();
      await scan();
    }
  });

for (const work of manifest)
  for (const width of widths)
    test(`Демо ${work.slug}: путь /works/ и адаптив ${width}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
      });
      const response = await page.goto(`works/${work.slug}/`);
      expect(response?.status()).toBe(200);
      await ready(page);
      expect((await page.title()).toUpperCase()).toContain(work.title);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        "content",
        "noindex, follow",
      );
      for (const section of await page.locator("main section").all()) {
        await section.scrollIntoViewIfNeeded();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
      }
      for (const img of await page.locator("img").all()) {
        if (await img.isVisible()) {
          await img.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              img.evaluate(
                (e: HTMLImageElement) => e.complete && e.naturalWidth > 0,
              ),
            )
            .toBe(true);
        }
      }
      expect(errors).toEqual([]);
    });

test("Калькулятор бухгалтерии работает из вложенного опубликованного пути", async ({
  page,
}) => {
  await page.goto("works/poryadok-v-uchete/");
  const calc = page.locator("#calculator");
  await calc.getByRole("radio", { name: "ООО", exact: true }).check();
  await calc.getByRole("checkbox", { name: "Маркетплейсы" }).check();
  await expect(calc.locator(".estimate strong")).toHaveText("12 400 ₽");
  await calc.getByRole("link", { name: "Получить точный расчёт" }).click();
  await expect(page.locator("#consult-business")).toHaveValue("ooo");
  await expect(page.locator("#consult-service")).toHaveValue("marketplace");
  await expect(page.locator(".selection-summary")).toContainText("12 400 ₽");
});
