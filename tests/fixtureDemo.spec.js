const { custometest } = require('../tests/utiles/fixture.js');

custometest('FixturDemo', async ({ authicatedpag }) => {

    await authicatedpag.goto(
        'https://eventhub.rahulshettyacademy.com/'
    );

});