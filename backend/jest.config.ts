
import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest/presets/default-esm",

  testEnvironment: "node",

  extensionsToTreatAsEsm: [".ts"],

  // globalSetup: './src/shared/tests/globalSetup.ts',
  // globalTeardown: './src/shared/tests/globalTeardown.ts',

  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        useESM: true,
      },
    ],
  },

  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },

  testMatch: [
    "**/*.test.ts",
    "**/*.spec.ts",
  ],

  clearMocks: true,
};

export default config;
