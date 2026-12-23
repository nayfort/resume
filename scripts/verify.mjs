import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
const locales = ["en", "ua"];
const translations = locales.map((language) =>
  JSON.parse(
    readFileSync(`src/utils/i18n/locales/${language}/translation.json`, "utf8"),
  ),
);
test("translations have matching sections and jobs", () => {
  for (const data of translations) {
    assert.deepEqual(
      Object.keys(data).sort(),
      Object.keys(translations[0]).sort(),
    );
    assert.deepEqual(
      Object.keys(data.jobs).sort(),
      Object.keys(translations[0].jobs).sort(),
    );
    assert.ok(data.printAction);
  }
});
for (const language of locales)
  test(`built PDF for ${language} is present`, () => {
    const pdf = readFileSync(`dist/Vladyslav-Mytrofanov-${language}.pdf`);
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    assert.match(pdf.subarray(-30).toString(), /%%EOF/);
  });
