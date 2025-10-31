import { Given, Then, When } from '@cucumber/cucumber';

Given('I am a user', async function () {
  // no-op
});

When('I send a request to config endpoint', async function (value: string) {
  // eslint-disable-next-line no-console
  console.log(`Sending request to ${value}`);
});

Then('the response should contain expected config', async function () {
  // no-op
});
