module.exports = {
    transform: {
        '^.+\\.ts?$': 'ts-jest',
    },
    testEnvironment: 'node',
    testRegex: '\\.(spec|test)\\.ts?$',
    moduleFileExtensions: ['js', 'ts'],
    modulePaths: ['<rootDir>/src/'],
    setupFilesAfterEnv: ['<rootDir>/jest.config.js'],
    clearMocks: true,
    forceExit: true,
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/app.ts',
        '!src/routes/**/*.ts',
        '!src/config/params/*.ts',
        '!src/config/environment/schemas/*.ts',
        '!src/test/**',
        '!src/types/graphql/**',
        '!src/localisation/**',
        '!src/types/**',
    ],
    coverageDirectory: '<rootDir>/coverage',
    coverageReporters: ['lcov', 'text', 'text-summary'],
    reporters: ['default', '<rootDir>/tools/coverage-total-reporter.js'],
    coverageThreshold: {
        './src/': {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80,
        },
    },
    globals: {
        __JEST__: true,
    },
    forceExit: true, // [boolean]
    testTimeout: 240000,
};
