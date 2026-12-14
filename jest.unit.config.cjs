const pkg = require('./package.json');

module.exports = {
  ...pkg.jest,
  globalSetup: undefined,
  testPathIgnorePatterns: ['__tests__/admin/', '__tests__/integration/'],
};
