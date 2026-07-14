'use strict';

exports.config = {
    user: 'BROWSERSTACK_USERNAME',
    key: 'BROWSERSTACK_ACCESS_KEY',

    specs: ['./test/specs/**/*.js'],
    exclude: [],

    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        browserVersion: 'latest',
        'bstack:options': {
            os: 'OS X',
            osVersion: 'Sonoma',
            sessionName: 'WebQR Camera Injection Test',
            projectName: 'WebQR Camera Test',
            buildName: 'WebQR Build 1',
            // Camera injection: both flags required by BrowserStack
            cameraInjection: true,
            cameraInjectionUrl: 'media://cf4eaa60d254ca7d08dfb7740db38dff801b0627'
        },
        'goog:chromeOptions': {
            args: [
                '--use-fake-ui-for-media-stream',
                '--use-fake-device-for-media-stream'
            ]
        }
    }],

    logLevel: 'info',
    bail: 0,
    baseUrl: 'https://www.the-qrcode-generator.com',
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: [
        ['browserstack', {
            browserstackLocal: false
        }]
    ],

    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    }
};