const { setHeadlessWhen, setCommonPlugins } = require("@codeceptjs/configure");
// turn on headless mode when running with HEADLESS=true environment variable
// export HEADLESS=true && npx codeceptjs run
//setHeadlessWhen(process.env.HEADLESS);

// enable all common plugins https://github.com/codeceptjs/configure#setcommonplugins
setCommonPlugins();

/** @type {CodeceptJS.MainConfig} */
exports.config = {
  tests: "./*_test.js",
  output: "./output",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "http://clarovideo.com",
      show: true,
      trace: true,
      windowSize: "1280x1020",
      geoLocation: { latitude: 19.4326, longitude: 99.1332 },
      contextOptions: {
        permissions: ['geolocation']
      },
      locale : "es-MX"
    },
  },

  include: {
    I: "./steps_file.js",
  },

  gherkin: {
    features: "./features/*.feature",
    steps: "./steps/claroVideo.js",
  },

  plugins: {
    allure: {
      enabled: false,
      require: "allure-codeceptjs",
      resultsDir: "allure-results",
    },
  },

  name: "clarovideo",
};
