import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testMatch: ["<rootDir>/src/**/*.test.{ts,tsx}"],
  clearMocks: true,
  moduleNameMapper: {
    "^@commons/(.*)$": "<rootDir>/src/commons/$1",
    "^@commons-ui/(.*)$": "<rootDir>/src/commons-ui/$1",
    "^@features/(.*)$": "<rootDir>/src/features/$1",
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  collectCoverageFrom: ["src/{commons,features}/**/*.{ts,tsx}", "!**/*.type.ts", "!**/__tests__/**"],
};

export default createJestConfig(config);
