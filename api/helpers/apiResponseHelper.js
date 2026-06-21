const { ApiException } = require("../../exceptions/customExceptions");

function assertApiSuccess(result, message = "Expected successful API response") {
  if (!result || result.body?.data === undefined) {
    throw new ApiException(message, { body: result?.body });
  }
  return result.body.data;
}

function assertErrorCode(error, expectedCode) {
  const code = error?.body?.error?.code || error?.context?.body?.error?.code;
  if (code !== expectedCode) {
    throw new ApiException(`Expected error code ${expectedCode} but got ${code}`, {
      body: error?.body || error?.context?.body
    });
  }
}

module.exports = { assertApiSuccess, assertErrorCode };
