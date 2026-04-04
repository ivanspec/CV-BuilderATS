# CV_Builder_ATS

[![Playwright Tests](https://github.com/ivanspec/cv_builder/actions/workflows/playwright.yml/badge.svg)](https://github.com/ivanspec/cv_builder/actions/workflows/playwright.yml)

A modern CV/Resume builder application built with [Next.js](https://nextjs.org), [React](https://react.dev), and [Tailwind CSS](https://tailwindcss.com).

## 📋 Requirements

Before you install and run this project, make sure you have the following installed:

- **Node.js**: Version 20.x or later (LTS recommended)
- **npm**: (Included with Node.js) or **Yarn** / **pnpm**

## 🚀 Getting Started

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/ivanspec/cv_builder.git
    cd cv_builder
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Install Playwright browsers (for testing):**
    ```bash
    npx playwright install chromium
    ```

### Basic Commands

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode on `http://localhost:3000` |
| `npm run build` | Builds the app for production in the `.next` folder |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint to check for code quality |
| `npm run stop` | Stops any running process on port 3000 (Unix/Linux/macOS). For Windows, use: `taskkill /F /IM node.exe` or manually kill the PID found from `netstat -ano \| findstr :3000` |

## 🧪 Testing

This project uses [Playwright](https://playwright.dev) for end-to-end testing.

### Run Tests

To run all tests in headless mode:
```bash
npm run test
```

### Run Tests with UI

To run tests using the Playwright UI (interactive mode):
```bash
npm run test:ui
```

### Test Reports

After running tests, you can view the HTML report:
```bash
npx playwright show-report test/playwright-report
```

## 🏗️ Project Structure

- `src/`: Application source code (Next.js App Router)
- `test/e2e/`: Playwright end-to-end test files
- `public/`: Static assets
- `docs/`: Project documentation

---

Learn more about [Next.js](https://nextjs.org/docs) or [Playwright](https://playwright.dev/docs/intro).
