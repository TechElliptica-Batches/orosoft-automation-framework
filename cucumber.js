module.exports = {
  default: {
    require: ["step-definitions/**/*.js", "support/**/*.js"],
    format: [
      "progress-bar",
      "html:reports/cucumber-report.html",
      "json:reports/cucumber-report.json"
    ],
    formatOptions: {
      snippetInterface: "async-await"
    },
    paths: ["features/**/*.feature"]
  }
};
