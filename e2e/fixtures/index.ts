import { test as base, expect } from "@playwright/test";
import { BuilderPage } from "../pages/BuilderPage";
import path from "path";
import fs from "fs";
import os from "os";

/**
 * Extended fixture type — adds `builder` and `tmpFile` helpers to every test.
 */
type Fixtures = {
  /** Pre-navigated BuilderPage with clean localStorage. */
  builder: BuilderPage;
  /** Write an object to a temp JSON file and return its path. Cleaned up after the test. */
  tmpFile: (data: unknown, filename?: string) => string;
};

export const test = base.extend<Fixtures>({
  builder: async ({ page }, use) => {
    const builder = new BuilderPage(page);
    await builder.goto();
    await use(builder);
  },

  tmpFile: async ({}, use) => {
    const createdDirs: string[] = [];

    const writeTempJSON = (data: unknown, filename = "test.json"): string => {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-e2e-"));
      createdDirs.push(dir);
      const filePath = path.join(dir, filename);
      fs.writeFileSync(filePath, JSON.stringify(data));
      return filePath;
    };

    await use(writeTempJSON);

    // Cleanup all temp dirs after each test
    for (const dir of createdDirs) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  },
});

export { expect };
