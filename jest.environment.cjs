// Use Jest's environment adapter with the project's own jsdom release.
const { default: JsdomEnvironment } = require('@jest/environment-jsdom-abstract');
const jsdom = require('jsdom');

module.exports = class extends JsdomEnvironment {
  constructor(config, context) {
    super(config, context, jsdom);
  }
};
