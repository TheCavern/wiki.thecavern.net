(() => {
"use strict";
var __webpack_modules__ = ({
"./node_modules/workbox-core/_private/Deferred.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Deferred: () => (Deferred)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * The Deferred class composes Promises in a way that allows for them to be
 * resolved or rejected from outside the constructor. In most cases promises
 * should be used directly, but Deferreds can be necessary when the logic to
 * resolve a promise must be separate.
 *
 * @private
 */
class Deferred {
    /**
     * Creates a promise and exposes its resolve and reject functions as methods.
     */
    constructor() {
        this.promise = new Promise((resolve, reject) => {
            this.resolve = resolve;
            this.reject = reject;
        });
    }
}



},
"./node_modules/workbox-core/_private/WorkboxError.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  WorkboxError: () => (WorkboxError)
});
/* import */ var _models_messages_messageGenerator_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/models/messages/messageGenerator.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Workbox errors should be thrown with this class.
 * This allows use to ensure the type easily in tests,
 * helps developers identify errors from workbox
 * easily and allows use to optimise error
 * messages correctly.
 *
 * @private
 */
class WorkboxError extends Error {
    /**
     *
     * @param {string} errorCode The error code that
     * identifies this particular error.
     * @param {Object=} details Any relevant arguments
     * that will help developers identify issues should
     * be added as a key on the context object.
     */
    constructor(errorCode, details) {
        const message = (0,_models_messages_messageGenerator_js__rspack_import_0.messageGenerator)(errorCode, details);
        super(message);
        this.name = errorCode;
        this.details = details;
    }
}



},
"./node_modules/workbox-core/_private/assert.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  assert: () => (finalAssertExports)
});
/* import */ var _private_WorkboxError_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/*
 * This method throws if the supplied value is not an array.
 * The destructed values are required to produce a meaningful error for users.
 * The destructed and restructured object is so it's clear what is
 * needed.
 */
const isArray = (value, details) => {
    if (!Array.isArray(value)) {
        throw new _private_WorkboxError_js__rspack_import_0.WorkboxError('not-an-array', details);
    }
};
const hasMethod = (object, expectedMethod, details) => {
    const type = typeof object[expectedMethod];
    if (type !== 'function') {
        details['expectedMethod'] = expectedMethod;
        throw new _private_WorkboxError_js__rspack_import_0.WorkboxError('missing-a-method', details);
    }
};
const isType = (object, expectedType, details) => {
    if (typeof object !== expectedType) {
        details['expectedType'] = expectedType;
        throw new _private_WorkboxError_js__rspack_import_0.WorkboxError('incorrect-type', details);
    }
};
const isInstance = (object, 
// Need the general type to do the check later.
// eslint-disable-next-line @typescript-eslint/ban-types
expectedClass, details) => {
    if (!(object instanceof expectedClass)) {
        details['expectedClassName'] = expectedClass.name;
        throw new _private_WorkboxError_js__rspack_import_0.WorkboxError('incorrect-class', details);
    }
};
const isOneOf = (value, validValues, details) => {
    if (!validValues.includes(value)) {
        details['validValueDescription'] = `Valid values are ${JSON.stringify(validValues)}.`;
        throw new _private_WorkboxError_js__rspack_import_0.WorkboxError('invalid-value', details);
    }
};
const isArrayOfClass = (value, 
// Need general type to do check later.
expectedClass, // eslint-disable-line
details) => {
    const error = new _private_WorkboxError_js__rspack_import_0.WorkboxError('not-array-of-class', details);
    if (!Array.isArray(value)) {
        throw error;
    }
    for (const item of value) {
        if (!(item instanceof expectedClass)) {
            throw error;
        }
    }
};
const finalAssertExports =  false
    ? 0
    : {
        hasMethod,
        isArray,
        isInstance,
        isOneOf,
        isType,
        isArrayOfClass,
    };



},
"./node_modules/workbox-core/_private/cacheMatchIgnoreParams.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  cacheMatchIgnoreParams: () => (cacheMatchIgnoreParams)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2020 Google LLC
  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

function stripParams(fullURL, ignoreParams) {
    const strippedURL = new URL(fullURL);
    for (const param of ignoreParams) {
        strippedURL.searchParams.delete(param);
    }
    return strippedURL.href;
}
/**
 * Matches an item in the cache, ignoring specific URL params. This is similar
 * to the `ignoreSearch` option, but it allows you to ignore just specific
 * params (while continuing to match on the others).
 *
 * @private
 * @param {Cache} cache
 * @param {Request} request
 * @param {Object} matchOptions
 * @param {Array<string>} ignoreParams
 * @return {Promise<Response|undefined>}
 */
async function cacheMatchIgnoreParams(cache, request, ignoreParams, matchOptions) {
    const strippedRequestURL = stripParams(request.url, ignoreParams);
    // If the request doesn't include any ignored params, match as normal.
    if (request.url === strippedRequestURL) {
        return cache.match(request, matchOptions);
    }
    // Otherwise, match by comparing keys
    const keysOptions = Object.assign(Object.assign({}, matchOptions), { ignoreSearch: true });
    const cacheKeys = await cache.keys(request, keysOptions);
    for (const cacheKey of cacheKeys) {
        const strippedCacheKeyURL = stripParams(cacheKey.url, ignoreParams);
        if (strippedRequestURL === strippedCacheKeyURL) {
            return cache.match(cacheKey, matchOptions);
        }
    }
    return;
}



},
"./node_modules/workbox-core/_private/cacheNames.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  cacheNames: () => (cacheNames)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

const _cacheNameDetails = {
    googleAnalytics: 'googleAnalytics',
    precache: 'precache-v2',
    prefix: 'workbox',
    runtime: 'runtime',
    suffix: typeof registration !== 'undefined' ? registration.scope : '',
};
const _createCacheName = (cacheName) => {
    return [_cacheNameDetails.prefix, cacheName, _cacheNameDetails.suffix]
        .filter((value) => value && value.length > 0)
        .join('-');
};
const eachCacheNameDetail = (fn) => {
    for (const key of Object.keys(_cacheNameDetails)) {
        fn(key);
    }
};
const cacheNames = {
    updateDetails: (details) => {
        eachCacheNameDetail((key) => {
            if (typeof details[key] === 'string') {
                _cacheNameDetails[key] = details[key];
            }
        });
    },
    getGoogleAnalyticsName: (userCacheName) => {
        return userCacheName || _createCacheName(_cacheNameDetails.googleAnalytics);
    },
    getPrecacheName: (userCacheName) => {
        return userCacheName || _createCacheName(_cacheNameDetails.precache);
    },
    getPrefix: () => {
        return _cacheNameDetails.prefix;
    },
    getRuntimeName: (userCacheName) => {
        return userCacheName || _createCacheName(_cacheNameDetails.runtime);
    },
    getSuffix: () => {
        return _cacheNameDetails.suffix;
    },
};


},
"./node_modules/workbox-core/_private/canConstructResponseFromBodyStream.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  canConstructResponseFromBodyStream: () => (canConstructResponseFromBodyStream)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

let supportStatus;
/**
 * A utility function that determines whether the current browser supports
 * constructing a new `Response` from a `response.body` stream.
 *
 * @return {boolean} `true`, if the current browser can successfully
 *     construct a `Response` from a `response.body` stream, `false` otherwise.
 *
 * @private
 */
function canConstructResponseFromBodyStream() {
    if (supportStatus === undefined) {
        const testResponse = new Response('');
        if ('body' in testResponse) {
            try {
                new Response(testResponse.body);
                supportStatus = true;
            }
            catch (error) {
                supportStatus = false;
            }
        }
        supportStatus = false;
    }
    return supportStatus;
}



},
"./node_modules/workbox-core/_private/executeQuotaErrorCallbacks.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  executeQuotaErrorCallbacks: () => (executeQuotaErrorCallbacks)
});
/* import */ var _private_logger_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var _models_quotaErrorCallbacks_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/models/quotaErrorCallbacks.js");
/* import */ var _version_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_2);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/



/**
 * Runs all of the callback functions, one at a time sequentially, in the order
 * in which they were registered.
 *
 * @memberof workbox-core
 * @private
 */
async function executeQuotaErrorCallbacks() {
    if (true) {
        _private_logger_js__rspack_import_0.logger.log(`About to run ${_models_quotaErrorCallbacks_js__rspack_import_1.quotaErrorCallbacks.size} ` +
            `callbacks to clean up caches.`);
    }
    for (const callback of _models_quotaErrorCallbacks_js__rspack_import_1.quotaErrorCallbacks) {
        await callback();
        if (true) {
            _private_logger_js__rspack_import_0.logger.log(callback, 'is complete.');
        }
    }
    if (true) {
        _private_logger_js__rspack_import_0.logger.log('Finished running callbacks.');
    }
}



},
"./node_modules/workbox-core/_private/getFriendlyURL.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getFriendlyURL: () => (getFriendlyURL)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

const getFriendlyURL = (url) => {
    const urlObj = new URL(String(url), location.href);
    // See https://github.com/GoogleChrome/workbox/issues/2323
    // We want to include everything, except for the origin if it's same-origin.
    return urlObj.href.replace(new RegExp(`^${location.origin}`), '');
};



},
"./node_modules/workbox-core/_private/logger.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  logger: () => (logger)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2019 Google LLC
  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

const logger = ( false
    ? 0
    : (() => {
        // Don't overwrite this value if it's already set.
        // See https://github.com/GoogleChrome/workbox/pull/2284#issuecomment-560470923
        if (!('__WB_DISABLE_DEV_LOGS' in globalThis)) {
            self.__WB_DISABLE_DEV_LOGS = false;
        }
        let inGroup = false;
        const methodToColorMap = {
            debug: `#7f8c8d`,
            log: `#2ecc71`,
            warn: `#f39c12`,
            error: `#c0392b`,
            groupCollapsed: `#3498db`,
            groupEnd: null, // No colored prefix on groupEnd
        };
        const print = function (method, args) {
            if (self.__WB_DISABLE_DEV_LOGS) {
                return;
            }
            if (method === 'groupCollapsed') {
                // Safari doesn't print all console.groupCollapsed() arguments:
                // https://bugs.webkit.org/show_bug.cgi?id=182754
                if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) {
                    console[method](...args);
                    return;
                }
            }
            const styles = [
                `background: ${methodToColorMap[method]}`,
                `border-radius: 0.5em`,
                `color: white`,
                `font-weight: bold`,
                `padding: 2px 0.5em`,
            ];
            // When in a group, the workbox prefix is not displayed.
            const logPrefix = inGroup ? [] : ['%cworkbox', styles.join(';')];
            console[method](...logPrefix, ...args);
            if (method === 'groupCollapsed') {
                inGroup = true;
            }
            if (method === 'groupEnd') {
                inGroup = false;
            }
        };
        // eslint-disable-next-line @typescript-eslint/ban-types
        const api = {};
        const loggerMethods = Object.keys(methodToColorMap);
        for (const key of loggerMethods) {
            const method = key;
            api[method] = (...args) => {
                print(method, args);
            };
        }
        return api;
    })());



},
"./node_modules/workbox-core/_private/timeout.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  timeout: () => (timeout)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2019 Google LLC
  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * Returns a promise that resolves and the passed number of milliseconds.
 * This utility is an async/await-friendly version of `setTimeout`.
 *
 * @param {number} ms
 * @return {Promise}
 * @private
 */
function timeout(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}


},
"./node_modules/workbox-core/_private/waitUntil.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  waitUntil: () => (waitUntil)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2020 Google LLC
  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * A utility method that makes it easier to use `event.waitUntil` with
 * async functions and return the result.
 *
 * @param {ExtendableEvent} event
 * @param {Function} asyncFn
 * @return {Function}
 * @private
 */
function waitUntil(event, asyncFn) {
    const returnPromise = asyncFn();
    event.waitUntil(returnPromise);
    return returnPromise;
}



},
"./node_modules/workbox-core/_version.js"() {

// @ts-ignore
try {
    self['workbox:core:7.4.0'] && _();
}
catch (e) { }


},
"./node_modules/workbox-core/copyResponse.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  copyResponse: () => (copyResponse)
});
/* import */ var _private_canConstructResponseFromBodyStream_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/canConstructResponseFromBodyStream.js");
/* import */ var _private_WorkboxError_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var _version_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_2);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/



/**
 * Allows developers to copy a response and modify its `headers`, `status`,
 * or `statusText` values (the values settable via a
 * [`ResponseInit`]{@link https://developer.mozilla.org/en-US/docs/Web/API/Response/Response#Syntax}
 * object in the constructor).
 * To modify these values, pass a function as the second argument. That
 * function will be invoked with a single object with the response properties
 * `{headers, status, statusText}`. The return value of this function will
 * be used as the `ResponseInit` for the new `Response`. To change the values
 * either modify the passed parameter(s) and return it, or return a totally
 * new object.
 *
 * This method is intentionally limited to same-origin responses, regardless of
 * whether CORS was used or not.
 *
 * @param {Response} response
 * @param {Function} modifier
 * @memberof workbox-core
 */
async function copyResponse(response, modifier) {
    let origin = null;
    // If response.url isn't set, assume it's cross-origin and keep origin null.
    if (response.url) {
        const responseURL = new URL(response.url);
        origin = responseURL.origin;
    }
    if (origin !== self.location.origin) {
        throw new _private_WorkboxError_js__rspack_import_1.WorkboxError('cross-origin-copy-response', { origin });
    }
    const clonedResponse = response.clone();
    // Create a fresh `ResponseInit` object by cloning the headers.
    const responseInit = {
        headers: new Headers(clonedResponse.headers),
        status: clonedResponse.status,
        statusText: clonedResponse.statusText,
    };
    // Apply any user modifications.
    const modifiedResponseInit = modifier ? modifier(responseInit) : responseInit;
    // Create the new response from the body stream and `ResponseInit`
    // modifications. Note: not all browsers support the Response.body stream,
    // so fall back to reading the entire body into memory as a blob.
    const body = (0,_private_canConstructResponseFromBodyStream_js__rspack_import_0.canConstructResponseFromBodyStream)()
        ? clonedResponse.body
        : await clonedResponse.blob();
    return new Response(body, modifiedResponseInit);
}



},
"./node_modules/workbox-core/models/messages/messageGenerator.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  messageGenerator: () => (messageGenerator)
});
/* import */ var _messages_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/models/messages/messages.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


const fallback = (code, ...args) => {
    let msg = code;
    if (args.length > 0) {
        msg += ` :: ${JSON.stringify(args)}`;
    }
    return msg;
};
const generatorFunction = (code, details = {}) => {
    const message = _messages_js__rspack_import_0.messages[code];
    if (!message) {
        throw new Error(`Unable to find message for code '${code}'.`);
    }
    return message(details);
};
const messageGenerator =  false ? 0 : generatorFunction;


},
"./node_modules/workbox-core/models/messages/messages.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  messages: () => (messages)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

const messages = {
    'invalid-value': ({ paramName, validValueDescription, value }) => {
        if (!paramName || !validValueDescription) {
            throw new Error(`Unexpected input to 'invalid-value' error.`);
        }
        return (`The '${paramName}' parameter was given a value with an ` +
            `unexpected value. ${validValueDescription} Received a value of ` +
            `${JSON.stringify(value)}.`);
    },
    'not-an-array': ({ moduleName, className, funcName, paramName }) => {
        if (!moduleName || !className || !funcName || !paramName) {
            throw new Error(`Unexpected input to 'not-an-array' error.`);
        }
        return (`The parameter '${paramName}' passed into ` +
            `'${moduleName}.${className}.${funcName}()' must be an array.`);
    },
    'incorrect-type': ({ expectedType, paramName, moduleName, className, funcName, }) => {
        if (!expectedType || !paramName || !moduleName || !funcName) {
            throw new Error(`Unexpected input to 'incorrect-type' error.`);
        }
        const classNameStr = className ? `${className}.` : '';
        return (`The parameter '${paramName}' passed into ` +
            `'${moduleName}.${classNameStr}` +
            `${funcName}()' must be of type ${expectedType}.`);
    },
    'incorrect-class': ({ expectedClassName, paramName, moduleName, className, funcName, isReturnValueProblem, }) => {
        if (!expectedClassName || !moduleName || !funcName) {
            throw new Error(`Unexpected input to 'incorrect-class' error.`);
        }
        const classNameStr = className ? `${className}.` : '';
        if (isReturnValueProblem) {
            return (`The return value from ` +
                `'${moduleName}.${classNameStr}${funcName}()' ` +
                `must be an instance of class ${expectedClassName}.`);
        }
        return (`The parameter '${paramName}' passed into ` +
            `'${moduleName}.${classNameStr}${funcName}()' ` +
            `must be an instance of class ${expectedClassName}.`);
    },
    'missing-a-method': ({ expectedMethod, paramName, moduleName, className, funcName, }) => {
        if (!expectedMethod ||
            !paramName ||
            !moduleName ||
            !className ||
            !funcName) {
            throw new Error(`Unexpected input to 'missing-a-method' error.`);
        }
        return (`${moduleName}.${className}.${funcName}() expected the ` +
            `'${paramName}' parameter to expose a '${expectedMethod}' method.`);
    },
    'add-to-cache-list-unexpected-type': ({ entry }) => {
        return (`An unexpected entry was passed to ` +
            `'workbox-precaching.PrecacheController.addToCacheList()' The entry ` +
            `'${JSON.stringify(entry)}' isn't supported. You must supply an array of ` +
            `strings with one or more characters, objects with a url property or ` +
            `Request objects.`);
    },
    'add-to-cache-list-conflicting-entries': ({ firstEntry, secondEntry }) => {
        if (!firstEntry || !secondEntry) {
            throw new Error(`Unexpected input to ` + `'add-to-cache-list-duplicate-entries' error.`);
        }
        return (`Two of the entries passed to ` +
            `'workbox-precaching.PrecacheController.addToCacheList()' had the URL ` +
            `${firstEntry} but different revision details. Workbox is ` +
            `unable to cache and version the asset correctly. Please remove one ` +
            `of the entries.`);
    },
    'plugin-error-request-will-fetch': ({ thrownErrorMessage }) => {
        if (!thrownErrorMessage) {
            throw new Error(`Unexpected input to ` + `'plugin-error-request-will-fetch', error.`);
        }
        return (`An error was thrown by a plugins 'requestWillFetch()' method. ` +
            `The thrown error message was: '${thrownErrorMessage}'.`);
    },
    'invalid-cache-name': ({ cacheNameId, value }) => {
        if (!cacheNameId) {
            throw new Error(`Expected a 'cacheNameId' for error 'invalid-cache-name'`);
        }
        return (`You must provide a name containing at least one character for ` +
            `setCacheDetails({${cacheNameId}: '...'}). Received a value of ` +
            `'${JSON.stringify(value)}'`);
    },
    'unregister-route-but-not-found-with-method': ({ method }) => {
        if (!method) {
            throw new Error(`Unexpected input to ` +
                `'unregister-route-but-not-found-with-method' error.`);
        }
        return (`The route you're trying to unregister was not  previously ` +
            `registered for the method type '${method}'.`);
    },
    'unregister-route-route-not-registered': () => {
        return (`The route you're trying to unregister was not previously ` +
            `registered.`);
    },
    'queue-replay-failed': ({ name }) => {
        return `Replaying the background sync queue '${name}' failed.`;
    },
    'duplicate-queue-name': ({ name }) => {
        return (`The Queue name '${name}' is already being used. ` +
            `All instances of backgroundSync.Queue must be given unique names.`);
    },
    'expired-test-without-max-age': ({ methodName, paramName }) => {
        return (`The '${methodName}()' method can only be used when the ` +
            `'${paramName}' is used in the constructor.`);
    },
    'unsupported-route-type': ({ moduleName, className, funcName, paramName }) => {
        return (`The supplied '${paramName}' parameter was an unsupported type. ` +
            `Please check the docs for ${moduleName}.${className}.${funcName} for ` +
            `valid input types.`);
    },
    'not-array-of-class': ({ value, expectedClass, moduleName, className, funcName, paramName, }) => {
        return (`The supplied '${paramName}' parameter must be an array of ` +
            `'${expectedClass}' objects. Received '${JSON.stringify(value)},'. ` +
            `Please check the call to ${moduleName}.${className}.${funcName}() ` +
            `to fix the issue.`);
    },
    'max-entries-or-age-required': ({ moduleName, className, funcName }) => {
        return (`You must define either config.maxEntries or config.maxAgeSeconds` +
            `in ${moduleName}.${className}.${funcName}`);
    },
    'statuses-or-headers-required': ({ moduleName, className, funcName }) => {
        return (`You must define either config.statuses or config.headers` +
            `in ${moduleName}.${className}.${funcName}`);
    },
    'invalid-string': ({ moduleName, funcName, paramName }) => {
        if (!paramName || !moduleName || !funcName) {
            throw new Error(`Unexpected input to 'invalid-string' error.`);
        }
        return (`When using strings, the '${paramName}' parameter must start with ` +
            `'http' (for cross-origin matches) or '/' (for same-origin matches). ` +
            `Please see the docs for ${moduleName}.${funcName}() for ` +
            `more info.`);
    },
    'channel-name-required': () => {
        return (`You must provide a channelName to construct a ` +
            `BroadcastCacheUpdate instance.`);
    },
    'invalid-responses-are-same-args': () => {
        return (`The arguments passed into responsesAreSame() appear to be ` +
            `invalid. Please ensure valid Responses are used.`);
    },
    'expire-custom-caches-only': () => {
        return (`You must provide a 'cacheName' property when using the ` +
            `expiration plugin with a runtime caching strategy.`);
    },
    'unit-must-be-bytes': ({ normalizedRangeHeader }) => {
        if (!normalizedRangeHeader) {
            throw new Error(`Unexpected input to 'unit-must-be-bytes' error.`);
        }
        return (`The 'unit' portion of the Range header must be set to 'bytes'. ` +
            `The Range header provided was "${normalizedRangeHeader}"`);
    },
    'single-range-only': ({ normalizedRangeHeader }) => {
        if (!normalizedRangeHeader) {
            throw new Error(`Unexpected input to 'single-range-only' error.`);
        }
        return (`Multiple ranges are not supported. Please use a  single start ` +
            `value, and optional end value. The Range header provided was ` +
            `"${normalizedRangeHeader}"`);
    },
    'invalid-range-values': ({ normalizedRangeHeader }) => {
        if (!normalizedRangeHeader) {
            throw new Error(`Unexpected input to 'invalid-range-values' error.`);
        }
        return (`The Range header is missing both start and end values. At least ` +
            `one of those values is needed. The Range header provided was ` +
            `"${normalizedRangeHeader}"`);
    },
    'no-range-header': () => {
        return `No Range header was found in the Request provided.`;
    },
    'range-not-satisfiable': ({ size, start, end }) => {
        return (`The start (${start}) and end (${end}) values in the Range are ` +
            `not satisfiable by the cached response, which is ${size} bytes.`);
    },
    'attempt-to-cache-non-get-request': ({ url, method }) => {
        return (`Unable to cache '${url}' because it is a '${method}' request and ` +
            `only 'GET' requests can be cached.`);
    },
    'cache-put-with-no-response': ({ url }) => {
        return (`There was an attempt to cache '${url}' but the response was not ` +
            `defined.`);
    },
    'no-response': ({ url, error }) => {
        let message = `The strategy could not generate a response for '${url}'.`;
        if (error) {
            message += ` The underlying error is ${error}.`;
        }
        return message;
    },
    'bad-precaching-response': ({ url, status }) => {
        return (`The precaching request for '${url}' failed` +
            (status ? ` with an HTTP status of ${status}.` : `.`));
    },
    'non-precached-url': ({ url }) => {
        return (`createHandlerBoundToURL('${url}') was called, but that URL is ` +
            `not precached. Please pass in a URL that is precached instead.`);
    },
    'add-to-cache-list-conflicting-integrities': ({ url }) => {
        return (`Two of the entries passed to ` +
            `'workbox-precaching.PrecacheController.addToCacheList()' had the URL ` +
            `${url} with different integrity values. Please remove one of them.`);
    },
    'missing-precache-entry': ({ cacheName, url }) => {
        return `Unable to find a precached response in ${cacheName} for ${url}.`;
    },
    'cross-origin-copy-response': ({ origin }) => {
        return (`workbox-core.copyResponse() can only be used with same-origin ` +
            `responses. It was passed a response with origin ${origin}.`);
    },
    'opaque-streams-source': ({ type }) => {
        const message = `One of the workbox-streams sources resulted in an ` +
            `'${type}' response.`;
        if (type === 'opaqueredirect') {
            return (`${message} Please do not use a navigation request that results ` +
                `in a redirect as a source.`);
        }
        return `${message} Please ensure your sources are CORS-enabled.`;
    },
};


},
"./node_modules/workbox-core/models/quotaErrorCallbacks.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  quotaErrorCallbacks: () => (quotaErrorCallbacks)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

// Callbacks to be executed whenever there's a quota error.
// Can't change Function type right now.
// eslint-disable-next-line @typescript-eslint/ban-types
const quotaErrorCallbacks = new Set();



},
"./node_modules/workbox-precaching/PrecacheController.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheController: () => (PrecacheController)
});
/* import */ var workbox_core_private_assert_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/assert.js");
/* import */ var workbox_core_private_cacheNames_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/cacheNames.js");
/* import */ var workbox_core_private_logger_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var workbox_core_private_waitUntil_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-core/_private/waitUntil.js");
/* import */ var _utils_createCacheKey_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-precaching/utils/createCacheKey.js");
/* import */ var _utils_PrecacheInstallReportPlugin_js__rspack_import_6 = __webpack_require__("./node_modules/workbox-precaching/utils/PrecacheInstallReportPlugin.js");
/* import */ var _utils_PrecacheCacheKeyPlugin_js__rspack_import_7 = __webpack_require__("./node_modules/workbox-precaching/utils/PrecacheCacheKeyPlugin.js");
/* import */ var _utils_printCleanupDetails_js__rspack_import_8 = __webpack_require__("./node_modules/workbox-precaching/utils/printCleanupDetails.js");
/* import */ var _utils_printInstallDetails_js__rspack_import_9 = __webpack_require__("./node_modules/workbox-precaching/utils/printInstallDetails.js");
/* import */ var _PrecacheStrategy_js__rspack_import_10 = __webpack_require__("./node_modules/workbox-precaching/PrecacheStrategy.js");
/* import */ var _version_js__rspack_import_11 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_11_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_11);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/












/**
 * Performs efficient precaching of assets.
 *
 * @memberof workbox-precaching
 */
class PrecacheController {
    /**
     * Create a new PrecacheController.
     *
     * @param {Object} [options]
     * @param {string} [options.cacheName] The cache to use for precaching.
     * @param {string} [options.plugins] Plugins to use when precaching as well
     * as responding to fetch events for precached assets.
     * @param {boolean} [options.fallbackToNetwork=true] Whether to attempt to
     * get the response from the network if there's a precache miss.
     */
    constructor({ cacheName, plugins = [], fallbackToNetwork = true, } = {}) {
        this._urlsToCacheKeys = new Map();
        this._urlsToCacheModes = new Map();
        this._cacheKeysToIntegrities = new Map();
        this._strategy = new _PrecacheStrategy_js__rspack_import_10.PrecacheStrategy({
            cacheName: workbox_core_private_cacheNames_js__rspack_import_1.cacheNames.getPrecacheName(cacheName),
            plugins: [
                ...plugins,
                new _utils_PrecacheCacheKeyPlugin_js__rspack_import_7.PrecacheCacheKeyPlugin({ precacheController: this }),
            ],
            fallbackToNetwork,
        });
        // Bind the install and activate methods to the instance.
        this.install = this.install.bind(this);
        this.activate = this.activate.bind(this);
    }
    /**
     * @type {workbox-precaching.PrecacheStrategy} The strategy created by this controller and
     * used to cache assets and respond to fetch events.
     */
    get strategy() {
        return this._strategy;
    }
    /**
     * Adds items to the precache list, removing any duplicates and
     * stores the files in the
     * {@link workbox-core.cacheNames|"precache cache"} when the service
     * worker installs.
     *
     * This method can be called multiple times.
     *
     * @param {Array<Object|string>} [entries=[]] Array of entries to precache.
     */
    precache(entries) {
        this.addToCacheList(entries);
        if (!this._installAndActiveListenersAdded) {
            self.addEventListener('install', this.install);
            self.addEventListener('activate', this.activate);
            this._installAndActiveListenersAdded = true;
        }
    }
    /**
     * This method will add items to the precache list, removing duplicates
     * and ensuring the information is valid.
     *
     * @param {Array<workbox-precaching.PrecacheController.PrecacheEntry|string>} entries
     *     Array of entries to precache.
     */
    addToCacheList(entries) {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isArray(entries, {
                moduleName: 'workbox-precaching',
                className: 'PrecacheController',
                funcName: 'addToCacheList',
                paramName: 'entries',
            });
        }
        const urlsToWarnAbout = [];
        for (const entry of entries) {
            // See https://github.com/GoogleChrome/workbox/issues/2259
            if (typeof entry === 'string') {
                urlsToWarnAbout.push(entry);
            }
            else if (entry && entry.revision === undefined) {
                urlsToWarnAbout.push(entry.url);
            }
            const { cacheKey, url } = (0,_utils_createCacheKey_js__rspack_import_5.createCacheKey)(entry);
            const cacheMode = typeof entry !== 'string' && entry.revision ? 'reload' : 'default';
            if (this._urlsToCacheKeys.has(url) &&
                this._urlsToCacheKeys.get(url) !== cacheKey) {
                throw new workbox_core_private_WorkboxError_js__rspack_import_3.WorkboxError('add-to-cache-list-conflicting-entries', {
                    firstEntry: this._urlsToCacheKeys.get(url),
                    secondEntry: cacheKey,
                });
            }
            if (typeof entry !== 'string' && entry.integrity) {
                if (this._cacheKeysToIntegrities.has(cacheKey) &&
                    this._cacheKeysToIntegrities.get(cacheKey) !== entry.integrity) {
                    throw new workbox_core_private_WorkboxError_js__rspack_import_3.WorkboxError('add-to-cache-list-conflicting-integrities', {
                        url,
                    });
                }
                this._cacheKeysToIntegrities.set(cacheKey, entry.integrity);
            }
            this._urlsToCacheKeys.set(url, cacheKey);
            this._urlsToCacheModes.set(url, cacheMode);
            if (urlsToWarnAbout.length > 0) {
                const warningMessage = `Workbox is precaching URLs without revision ` +
                    `info: ${urlsToWarnAbout.join(', ')}\nThis is generally NOT safe. ` +
                    `Learn more at https://bit.ly/wb-precache`;
                if (false) {}
                else {
                    workbox_core_private_logger_js__rspack_import_2.logger.warn(warningMessage);
                }
            }
        }
    }
    /**
     * Precaches new and updated assets. Call this method from the service worker
     * install event.
     *
     * Note: this method calls `event.waitUntil()` for you, so you do not need
     * to call it yourself in your event handlers.
     *
     * @param {ExtendableEvent} event
     * @return {Promise<workbox-precaching.InstallResult>}
     */
    install(event) {
        // waitUntil returns Promise<any>
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return (0,workbox_core_private_waitUntil_js__rspack_import_4.waitUntil)(event, async () => {
            const installReportPlugin = new _utils_PrecacheInstallReportPlugin_js__rspack_import_6.PrecacheInstallReportPlugin();
            this.strategy.plugins.push(installReportPlugin);
            // Cache entries one at a time.
            // See https://github.com/GoogleChrome/workbox/issues/2528
            for (const [url, cacheKey] of this._urlsToCacheKeys) {
                const integrity = this._cacheKeysToIntegrities.get(cacheKey);
                const cacheMode = this._urlsToCacheModes.get(url);
                const request = new Request(url, {
                    integrity,
                    cache: cacheMode,
                    credentials: 'same-origin',
                });
                await Promise.all(this.strategy.handleAll({
                    params: { cacheKey },
                    request,
                    event,
                }));
            }
            const { updatedURLs, notUpdatedURLs } = installReportPlugin;
            if (true) {
                (0,_utils_printInstallDetails_js__rspack_import_9.printInstallDetails)(updatedURLs, notUpdatedURLs);
            }
            return { updatedURLs, notUpdatedURLs };
        });
    }
    /**
     * Deletes assets that are no longer present in the current precache manifest.
     * Call this method from the service worker activate event.
     *
     * Note: this method calls `event.waitUntil()` for you, so you do not need
     * to call it yourself in your event handlers.
     *
     * @param {ExtendableEvent} event
     * @return {Promise<workbox-precaching.CleanupResult>}
     */
    activate(event) {
        // waitUntil returns Promise<any>
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return (0,workbox_core_private_waitUntil_js__rspack_import_4.waitUntil)(event, async () => {
            const cache = await self.caches.open(this.strategy.cacheName);
            const currentlyCachedRequests = await cache.keys();
            const expectedCacheKeys = new Set(this._urlsToCacheKeys.values());
            const deletedURLs = [];
            for (const request of currentlyCachedRequests) {
                if (!expectedCacheKeys.has(request.url)) {
                    await cache.delete(request);
                    deletedURLs.push(request.url);
                }
            }
            if (true) {
                (0,_utils_printCleanupDetails_js__rspack_import_8.printCleanupDetails)(deletedURLs);
            }
            return { deletedURLs };
        });
    }
    /**
     * Returns a mapping of a precached URL to the corresponding cache key, taking
     * into account the revision information for the URL.
     *
     * @return {Map<string, string>} A URL to cache key mapping.
     */
    getURLsToCacheKeys() {
        return this._urlsToCacheKeys;
    }
    /**
     * Returns a list of all the URLs that have been precached by the current
     * service worker.
     *
     * @return {Array<string>} The precached URLs.
     */
    getCachedURLs() {
        return [...this._urlsToCacheKeys.keys()];
    }
    /**
     * Returns the cache key used for storing a given URL. If that URL is
     * unversioned, like `/index.html', then the cache key will be the original
     * URL with a search parameter appended to it.
     *
     * @param {string} url A URL whose cache key you want to look up.
     * @return {string} The versioned URL that corresponds to a cache key
     * for the original URL, or undefined if that URL isn't precached.
     */
    getCacheKeyForURL(url) {
        const urlObject = new URL(url, location.href);
        return this._urlsToCacheKeys.get(urlObject.href);
    }
    /**
     * @param {string} url A cache key whose SRI you want to look up.
     * @return {string} The subresource integrity associated with the cache key,
     * or undefined if it's not set.
     */
    getIntegrityForCacheKey(cacheKey) {
        return this._cacheKeysToIntegrities.get(cacheKey);
    }
    /**
     * This acts as a drop-in replacement for
     * [`cache.match()`](https://developer.mozilla.org/en-US/docs/Web/API/Cache/match)
     * with the following differences:
     *
     * - It knows what the name of the precache is, and only checks in that cache.
     * - It allows you to pass in an "original" URL without versioning parameters,
     * and it will automatically look up the correct cache key for the currently
     * active revision of that URL.
     *
     * E.g., `matchPrecache('index.html')` will find the correct precached
     * response for the currently active service worker, even if the actual cache
     * key is `'/index.html?__WB_REVISION__=1234abcd'`.
     *
     * @param {string|Request} request The key (without revisioning parameters)
     * to look up in the precache.
     * @return {Promise<Response|undefined>}
     */
    async matchPrecache(request) {
        const url = request instanceof Request ? request.url : request;
        const cacheKey = this.getCacheKeyForURL(url);
        if (cacheKey) {
            const cache = await self.caches.open(this.strategy.cacheName);
            return cache.match(cacheKey);
        }
        return undefined;
    }
    /**
     * Returns a function that looks up `url` in the precache (taking into
     * account revision information), and returns the corresponding `Response`.
     *
     * @param {string} url The precached URL which will be used to lookup the
     * `Response`.
     * @return {workbox-routing~handlerCallback}
     */
    createHandlerBoundToURL(url) {
        const cacheKey = this.getCacheKeyForURL(url);
        if (!cacheKey) {
            throw new workbox_core_private_WorkboxError_js__rspack_import_3.WorkboxError('non-precached-url', { url });
        }
        return (options) => {
            options.request = new Request(url);
            options.params = Object.assign({ cacheKey }, options.params);
            return this.strategy.handle(options);
        };
    }
}



},
"./node_modules/workbox-precaching/PrecacheFallbackPlugin.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheFallbackPlugin: () => (PrecacheFallbackPlugin)
});
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * `PrecacheFallbackPlugin` allows you to specify an "offline fallback"
 * response to be used when a given strategy is unable to generate a response.
 *
 * It does this by intercepting the `handlerDidError` plugin callback
 * and returning a precached response, taking the expected revision parameter
 * into account automatically.
 *
 * Unless you explicitly pass in a `PrecacheController` instance to the
 * constructor, the default instance will be used. Generally speaking, most
 * developers will end up using the default.
 *
 * @memberof workbox-precaching
 */
class PrecacheFallbackPlugin {
    /**
     * Constructs a new PrecacheFallbackPlugin with the associated fallbackURL.
     *
     * @param {Object} config
     * @param {string} config.fallbackURL A precached URL to use as the fallback
     *     if the associated strategy can't generate a response.
     * @param {PrecacheController} [config.precacheController] An optional
     *     PrecacheController instance. If not provided, the default
     *     PrecacheController will be used.
     */
    constructor({ fallbackURL, precacheController, }) {
        /**
         * @return {Promise<Response>} The precache response for the fallback URL.
         *
         * @private
         */
        this.handlerDidError = () => this._precacheController.matchPrecache(this._fallbackURL);
        this._fallbackURL = fallbackURL;
        this._precacheController =
            precacheController || (0,_utils_getOrCreatePrecacheController_js__rspack_import_0.getOrCreatePrecacheController)();
    }
}



},
"./node_modules/workbox-precaching/PrecacheRoute.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheRoute: () => (PrecacheRoute)
});
/* import */ var workbox_core_private_logger_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var workbox_core_private_getFriendlyURL_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/getFriendlyURL.js");
/* import */ var workbox_routing_Route_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-routing/Route.js");
/* import */ var _utils_generateURLVariations_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-precaching/utils/generateURLVariations.js");
/* import */ var _version_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_4_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_4);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/





/**
 * A subclass of {@link workbox-routing.Route} that takes a
 * {@link workbox-precaching.PrecacheController}
 * instance and uses it to match incoming requests and handle fetching
 * responses from the precache.
 *
 * @memberof workbox-precaching
 * @extends workbox-routing.Route
 */
class PrecacheRoute extends workbox_routing_Route_js__rspack_import_2.Route {
    /**
     * @param {PrecacheController} precacheController A `PrecacheController`
     * instance used to both match requests and respond to fetch events.
     * @param {Object} [options] Options to control how requests are matched
     * against the list of precached URLs.
     * @param {string} [options.directoryIndex=index.html] The `directoryIndex` will
     * check cache entries for a URLs ending with '/' to see if there is a hit when
     * appending the `directoryIndex` value.
     * @param {Array<RegExp>} [options.ignoreURLParametersMatching=[/^utm_/, /^fbclid$/]] An
     * array of regex's to remove search params when looking for a cache match.
     * @param {boolean} [options.cleanURLs=true] The `cleanURLs` option will
     * check the cache for the URL with a `.html` added to the end of the end.
     * @param {workbox-precaching~urlManipulation} [options.urlManipulation]
     * This is a function that should take a URL and return an array of
     * alternative URLs that should be checked for precache matches.
     */
    constructor(precacheController, options) {
        const match = ({ request, }) => {
            const urlsToCacheKeys = precacheController.getURLsToCacheKeys();
            for (const possibleURL of (0,_utils_generateURLVariations_js__rspack_import_3.generateURLVariations)(request.url, options)) {
                const cacheKey = urlsToCacheKeys.get(possibleURL);
                if (cacheKey) {
                    const integrity = precacheController.getIntegrityForCacheKey(cacheKey);
                    return { cacheKey, integrity };
                }
            }
            if (true) {
                workbox_core_private_logger_js__rspack_import_0.logger.debug(`Precaching did not find a match for ` + (0,workbox_core_private_getFriendlyURL_js__rspack_import_1.getFriendlyURL)(request.url));
            }
            return;
        };
        super(match, precacheController.strategy);
    }
}



},
"./node_modules/workbox-precaching/PrecacheStrategy.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheStrategy: () => (PrecacheStrategy)
});
/* import */ var workbox_core_copyResponse_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/copyResponse.js");
/* import */ var workbox_core_private_cacheNames_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/cacheNames.js");
/* import */ var workbox_core_private_getFriendlyURL_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-core/_private/getFriendlyURL.js");
/* import */ var workbox_core_private_logger_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var workbox_strategies_Strategy_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-strategies/Strategy.js");
/* import */ var _version_js__rspack_import_6 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_6_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_6);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/







/**
 * A {@link workbox-strategies.Strategy} implementation
 * specifically designed to work with
 * {@link workbox-precaching.PrecacheController}
 * to both cache and fetch precached assets.
 *
 * Note: an instance of this class is created automatically when creating a
 * `PrecacheController`; it's generally not necessary to create this yourself.
 *
 * @extends workbox-strategies.Strategy
 * @memberof workbox-precaching
 */
class PrecacheStrategy extends workbox_strategies_Strategy_js__rspack_import_5.Strategy {
    /**
     *
     * @param {Object} [options]
     * @param {string} [options.cacheName] Cache name to store and retrieve
     * requests. Defaults to the cache names provided by
     * {@link workbox-core.cacheNames}.
     * @param {Array<Object>} [options.plugins] {@link https://developers.google.com/web/tools/workbox/guides/using-plugins|Plugins}
     * to use in conjunction with this caching strategy.
     * @param {Object} [options.fetchOptions] Values passed along to the
     * {@link https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch#Parameters|init}
     * of all fetch() requests made by this strategy.
     * @param {Object} [options.matchOptions] The
     * {@link https://w3c.github.io/ServiceWorker/#dictdef-cachequeryoptions|CacheQueryOptions}
     * for any `cache.match()` or `cache.put()` calls made by this strategy.
     * @param {boolean} [options.fallbackToNetwork=true] Whether to attempt to
     * get the response from the network if there's a precache miss.
     */
    constructor(options = {}) {
        options.cacheName = workbox_core_private_cacheNames_js__rspack_import_1.cacheNames.getPrecacheName(options.cacheName);
        super(options);
        this._fallbackToNetwork =
            options.fallbackToNetwork === false ? false : true;
        // Redirected responses cannot be used to satisfy a navigation request, so
        // any redirected response must be "copied" rather than cloned, so the new
        // response doesn't contain the `redirected` flag. See:
        // https://bugs.chromium.org/p/chromium/issues/detail?id=669363&desc=2#c1
        this.plugins.push(PrecacheStrategy.copyRedirectedCacheableResponsesPlugin);
    }
    /**
     * @private
     * @param {Request|string} request A request to run this strategy for.
     * @param {workbox-strategies.StrategyHandler} handler The event that
     *     triggered the request.
     * @return {Promise<Response>}
     */
    async _handle(request, handler) {
        const response = await handler.cacheMatch(request);
        if (response) {
            return response;
        }
        // If this is an `install` event for an entry that isn't already cached,
        // then populate the cache.
        if (handler.event && handler.event.type === 'install') {
            return await this._handleInstall(request, handler);
        }
        // Getting here means something went wrong. An entry that should have been
        // precached wasn't found in the cache.
        return await this._handleFetch(request, handler);
    }
    async _handleFetch(request, handler) {
        let response;
        const params = (handler.params || {});
        // Fall back to the network if we're configured to do so.
        if (this._fallbackToNetwork) {
            if (true) {
                workbox_core_private_logger_js__rspack_import_3.logger.warn(`The precached response for ` +
                    `${(0,workbox_core_private_getFriendlyURL_js__rspack_import_2.getFriendlyURL)(request.url)} in ${this.cacheName} was not ` +
                    `found. Falling back to the network.`);
            }
            const integrityInManifest = params.integrity;
            const integrityInRequest = request.integrity;
            const noIntegrityConflict = !integrityInRequest || integrityInRequest === integrityInManifest;
            // Do not add integrity if the original request is no-cors
            // See https://github.com/GoogleChrome/workbox/issues/3096
            response = await handler.fetch(new Request(request, {
                integrity: request.mode !== 'no-cors'
                    ? integrityInRequest || integrityInManifest
                    : undefined,
            }));
            // It's only "safe" to repair the cache if we're using SRI to guarantee
            // that the response matches the precache manifest's expectations,
            // and there's either a) no integrity property in the incoming request
            // or b) there is an integrity, and it matches the precache manifest.
            // See https://github.com/GoogleChrome/workbox/issues/2858
            // Also if the original request users no-cors we don't use integrity.
            // See https://github.com/GoogleChrome/workbox/issues/3096
            if (integrityInManifest &&
                noIntegrityConflict &&
                request.mode !== 'no-cors') {
                this._useDefaultCacheabilityPluginIfNeeded();
                const wasCached = await handler.cachePut(request, response.clone());
                if (true) {
                    if (wasCached) {
                        workbox_core_private_logger_js__rspack_import_3.logger.log(`A response for ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_2.getFriendlyURL)(request.url)} ` +
                            `was used to "repair" the precache.`);
                    }
                }
            }
        }
        else {
            // This shouldn't normally happen, but there are edge cases:
            // https://github.com/GoogleChrome/workbox/issues/1441
            throw new workbox_core_private_WorkboxError_js__rspack_import_4.WorkboxError('missing-precache-entry', {
                cacheName: this.cacheName,
                url: request.url,
            });
        }
        if (true) {
            const cacheKey = params.cacheKey || (await handler.getCacheKey(request, 'read'));
            // Workbox is going to handle the route.
            // print the routing details to the console.
            workbox_core_private_logger_js__rspack_import_3.logger.groupCollapsed(`Precaching is responding to: ` + (0,workbox_core_private_getFriendlyURL_js__rspack_import_2.getFriendlyURL)(request.url));
            workbox_core_private_logger_js__rspack_import_3.logger.log(`Serving the precached url: ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_2.getFriendlyURL)(cacheKey instanceof Request ? cacheKey.url : cacheKey)}`);
            workbox_core_private_logger_js__rspack_import_3.logger.groupCollapsed(`View request details here.`);
            workbox_core_private_logger_js__rspack_import_3.logger.log(request);
            workbox_core_private_logger_js__rspack_import_3.logger.groupEnd();
            workbox_core_private_logger_js__rspack_import_3.logger.groupCollapsed(`View response details here.`);
            workbox_core_private_logger_js__rspack_import_3.logger.log(response);
            workbox_core_private_logger_js__rspack_import_3.logger.groupEnd();
            workbox_core_private_logger_js__rspack_import_3.logger.groupEnd();
        }
        return response;
    }
    async _handleInstall(request, handler) {
        this._useDefaultCacheabilityPluginIfNeeded();
        const response = await handler.fetch(request);
        // Make sure we defer cachePut() until after we know the response
        // should be cached; see https://github.com/GoogleChrome/workbox/issues/2737
        const wasCached = await handler.cachePut(request, response.clone());
        if (!wasCached) {
            // Throwing here will lead to the `install` handler failing, which
            // we want to do if *any* of the responses aren't safe to cache.
            throw new workbox_core_private_WorkboxError_js__rspack_import_4.WorkboxError('bad-precaching-response', {
                url: request.url,
                status: response.status,
            });
        }
        return response;
    }
    /**
     * This method is complex, as there a number of things to account for:
     *
     * The `plugins` array can be set at construction, and/or it might be added to
     * to at any time before the strategy is used.
     *
     * At the time the strategy is used (i.e. during an `install` event), there
     * needs to be at least one plugin that implements `cacheWillUpdate` in the
     * array, other than `copyRedirectedCacheableResponsesPlugin`.
     *
     * - If this method is called and there are no suitable `cacheWillUpdate`
     * plugins, we need to add `defaultPrecacheCacheabilityPlugin`.
     *
     * - If this method is called and there is exactly one `cacheWillUpdate`, then
     * we don't have to do anything (this might be a previously added
     * `defaultPrecacheCacheabilityPlugin`, or it might be a custom plugin).
     *
     * - If this method is called and there is more than one `cacheWillUpdate`,
     * then we need to check if one is `defaultPrecacheCacheabilityPlugin`. If so,
     * we need to remove it. (This situation is unlikely, but it could happen if
     * the strategy is used multiple times, the first without a `cacheWillUpdate`,
     * and then later on after manually adding a custom `cacheWillUpdate`.)
     *
     * See https://github.com/GoogleChrome/workbox/issues/2737 for more context.
     *
     * @private
     */
    _useDefaultCacheabilityPluginIfNeeded() {
        let defaultPluginIndex = null;
        let cacheWillUpdatePluginCount = 0;
        for (const [index, plugin] of this.plugins.entries()) {
            // Ignore the copy redirected plugin when determining what to do.
            if (plugin === PrecacheStrategy.copyRedirectedCacheableResponsesPlugin) {
                continue;
            }
            // Save the default plugin's index, in case it needs to be removed.
            if (plugin === PrecacheStrategy.defaultPrecacheCacheabilityPlugin) {
                defaultPluginIndex = index;
            }
            if (plugin.cacheWillUpdate) {
                cacheWillUpdatePluginCount++;
            }
        }
        if (cacheWillUpdatePluginCount === 0) {
            this.plugins.push(PrecacheStrategy.defaultPrecacheCacheabilityPlugin);
        }
        else if (cacheWillUpdatePluginCount > 1 && defaultPluginIndex !== null) {
            // Only remove the default plugin; multiple custom plugins are allowed.
            this.plugins.splice(defaultPluginIndex, 1);
        }
        // Nothing needs to be done if cacheWillUpdatePluginCount is 1
    }
}
PrecacheStrategy.defaultPrecacheCacheabilityPlugin = {
    async cacheWillUpdate({ response }) {
        if (!response || response.status >= 400) {
            return null;
        }
        return response;
    },
};
PrecacheStrategy.copyRedirectedCacheableResponsesPlugin = {
    async cacheWillUpdate({ response }) {
        return response.redirected ? await (0,workbox_core_copyResponse_js__rspack_import_0.copyResponse)(response) : response;
    },
};



},
"./node_modules/workbox-precaching/_types.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

// * * * IMPORTANT! * * *
// ------------------------------------------------------------------------- //
// jdsoc type definitions cannot be declared above TypeScript definitions or
// they'll be stripped from the built `.js` files, and they'll only be in the
// `d.ts` files, which aren't read by the jsdoc generator. As a result we
// have to put declare them below.
/**
 * @typedef {Object} InstallResult
 * @property {Array<string>} updatedURLs List of URLs that were updated during
 * installation.
 * @property {Array<string>} notUpdatedURLs List of URLs that were already up to
 * date.
 *
 * @memberof workbox-precaching
 */
/**
 * @typedef {Object} CleanupResult
 * @property {Array<string>} deletedCacheRequests List of URLs that were deleted
 * while cleaning up the cache.
 *
 * @memberof workbox-precaching
 */
/**
 * @typedef {Object} PrecacheEntry
 * @property {string} url URL to precache.
 * @property {string} [revision] Revision information for the URL.
 * @property {string} [integrity] Integrity metadata that will be used when
 * making the network request for the URL.
 *
 * @memberof workbox-precaching
 */
/**
 * The "urlManipulation" callback can be used to determine if there are any
 * additional permutations of a URL that should be used to check against
 * the available precached files.
 *
 * For example, Workbox supports checking for '/index.html' when the URL
 * '/' is provided. This callback allows additional, custom checks.
 *
 * @callback ~urlManipulation
 * @param {Object} context
 * @param {URL} context.url The request's URL.
 * @return {Array<URL>} To add additional urls to test, return an Array of
 * URLs. Please note that these **should not be strings**, but URL objects.
 *
 * @memberof workbox-precaching
 */


},
"./node_modules/workbox-precaching/_version.js"() {

// @ts-ignore
try {
    self['workbox:precaching:7.4.0'] && _();
}
catch (e) { }


},
"./node_modules/workbox-precaching/addPlugins.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  addPlugins: () => (addPlugins)
});
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Adds plugins to the precaching strategy.
 *
 * @param {Array<Object>} plugins
 *
 * @memberof workbox-precaching
 */
function addPlugins(plugins) {
    const precacheController = (0,_utils_getOrCreatePrecacheController_js__rspack_import_0.getOrCreatePrecacheController)();
    precacheController.strategy.plugins.push(...plugins);
}



},
"./node_modules/workbox-precaching/addRoute.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  addRoute: () => (addRoute)
});
/* import */ var workbox_routing_registerRoute_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-routing/registerRoute.js");
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _PrecacheRoute_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-precaching/PrecacheRoute.js");
/* import */ var _version_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_3);
/*
  Copyright 2019 Google LLC
  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/




/**
 * Add a `fetch` listener to the service worker that will
 * respond to
 * [network requests]{@link https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers#Custom_responses_to_requests}
 * with precached assets.
 *
 * Requests for assets that aren't precached, the `FetchEvent` will not be
 * responded to, allowing the event to fall through to other `fetch` event
 * listeners.
 *
 * @param {Object} [options] See the {@link workbox-precaching.PrecacheRoute}
 * options.
 *
 * @memberof workbox-precaching
 */
function addRoute(options) {
    const precacheController = (0,_utils_getOrCreatePrecacheController_js__rspack_import_1.getOrCreatePrecacheController)();
    const precacheRoute = new _PrecacheRoute_js__rspack_import_2.PrecacheRoute(precacheController, options);
    (0,workbox_routing_registerRoute_js__rspack_import_0.registerRoute)(precacheRoute);
}



},
"./node_modules/workbox-precaching/cleanupOutdatedCaches.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  cleanupOutdatedCaches: () => (cleanupOutdatedCaches)
});
/* import */ var workbox_core_private_cacheNames_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/cacheNames.js");
/* import */ var workbox_core_private_logger_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var _utils_deleteOutdatedCaches_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-precaching/utils/deleteOutdatedCaches.js");
/* import */ var _version_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_3);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/




/**
 * Adds an `activate` event listener which will clean up incompatible
 * precaches that were created by older versions of Workbox.
 *
 * @memberof workbox-precaching
 */
function cleanupOutdatedCaches() {
    // See https://github.com/Microsoft/TypeScript/issues/28357#issuecomment-436484705
    self.addEventListener('activate', ((event) => {
        const cacheName = workbox_core_private_cacheNames_js__rspack_import_0.cacheNames.getPrecacheName();
        event.waitUntil((0,_utils_deleteOutdatedCaches_js__rspack_import_2.deleteOutdatedCaches)(cacheName).then((cachesDeleted) => {
            if (true) {
                if (cachesDeleted.length > 0) {
                    workbox_core_private_logger_js__rspack_import_1.logger.log(`The following out-of-date precaches were cleaned up ` +
                        `automatically:`, cachesDeleted);
                }
            }
        }));
    }));
}



},
"./node_modules/workbox-precaching/createHandlerBoundToURL.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  createHandlerBoundToURL: () => (createHandlerBoundToURL)
});
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Helper function that calls
 * {@link PrecacheController#createHandlerBoundToURL} on the default
 * {@link PrecacheController} instance.
 *
 * If you are creating your own {@link PrecacheController}, then call the
 * {@link PrecacheController#createHandlerBoundToURL} on that instance,
 * instead of using this function.
 *
 * @param {string} url The precached URL which will be used to lookup the
 * `Response`.
 * @param {boolean} [fallbackToNetwork=true] Whether to attempt to get the
 * response from the network if there's a precache miss.
 * @return {workbox-routing~handlerCallback}
 *
 * @memberof workbox-precaching
 */
function createHandlerBoundToURL(url) {
    const precacheController = (0,_utils_getOrCreatePrecacheController_js__rspack_import_0.getOrCreatePrecacheController)();
    return precacheController.createHandlerBoundToURL(url);
}



},
"./node_modules/workbox-precaching/getCacheKeyForURL.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getCacheKeyForURL: () => (getCacheKeyForURL)
});
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Takes in a URL, and returns the corresponding URL that could be used to
 * lookup the entry in the precache.
 *
 * If a relative URL is provided, the location of the service worker file will
 * be used as the base.
 *
 * For precached entries without revision information, the cache key will be the
 * same as the original URL.
 *
 * For precached entries with revision information, the cache key will be the
 * original URL with the addition of a query parameter used for keeping track of
 * the revision info.
 *
 * @param {string} url The URL whose cache key to look up.
 * @return {string} The cache key that corresponds to that URL.
 *
 * @memberof workbox-precaching
 */
function getCacheKeyForURL(url) {
    const precacheController = (0,_utils_getOrCreatePrecacheController_js__rspack_import_0.getOrCreatePrecacheController)();
    return precacheController.getCacheKeyForURL(url);
}



},
"./node_modules/workbox-precaching/index.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheController: () => (/* reexport safe */ _PrecacheController_js__rspack_import_8.PrecacheController),
  PrecacheFallbackPlugin: () => (/* reexport safe */ _PrecacheFallbackPlugin_js__rspack_import_11.PrecacheFallbackPlugin),
  PrecacheRoute: () => (/* reexport safe */ _PrecacheRoute_js__rspack_import_9.PrecacheRoute),
  PrecacheStrategy: () => (/* reexport safe */ _PrecacheStrategy_js__rspack_import_10.PrecacheStrategy),
  addPlugins: () => (/* reexport safe */ _addPlugins_js__rspack_import_0.addPlugins),
  addRoute: () => (/* reexport safe */ _addRoute_js__rspack_import_1.addRoute),
  cleanupOutdatedCaches: () => (/* reexport safe */ _cleanupOutdatedCaches_js__rspack_import_2.cleanupOutdatedCaches),
  createHandlerBoundToURL: () => (/* reexport safe */ _createHandlerBoundToURL_js__rspack_import_3.createHandlerBoundToURL),
  getCacheKeyForURL: () => (/* reexport safe */ _getCacheKeyForURL_js__rspack_import_4.getCacheKeyForURL),
  matchPrecache: () => (/* reexport safe */ _matchPrecache_js__rspack_import_5.matchPrecache),
  precache: () => (/* reexport safe */ _precache_js__rspack_import_6.precache),
  precacheAndRoute: () => (/* reexport safe */ _precacheAndRoute_js__rspack_import_7.precacheAndRoute)
});
/* import */ var _addPlugins_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/addPlugins.js");
/* import */ var _addRoute_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/addRoute.js");
/* import */ var _cleanupOutdatedCaches_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-precaching/cleanupOutdatedCaches.js");
/* import */ var _createHandlerBoundToURL_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-precaching/createHandlerBoundToURL.js");
/* import */ var _getCacheKeyForURL_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-precaching/getCacheKeyForURL.js");
/* import */ var _matchPrecache_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-precaching/matchPrecache.js");
/* import */ var _precache_js__rspack_import_6 = __webpack_require__("./node_modules/workbox-precaching/precache.js");
/* import */ var _precacheAndRoute_js__rspack_import_7 = __webpack_require__("./node_modules/workbox-precaching/precacheAndRoute.js");
/* import */ var _PrecacheController_js__rspack_import_8 = __webpack_require__("./node_modules/workbox-precaching/PrecacheController.js");
/* import */ var _PrecacheRoute_js__rspack_import_9 = __webpack_require__("./node_modules/workbox-precaching/PrecacheRoute.js");
/* import */ var _PrecacheStrategy_js__rspack_import_10 = __webpack_require__("./node_modules/workbox-precaching/PrecacheStrategy.js");
/* import */ var _PrecacheFallbackPlugin_js__rspack_import_11 = __webpack_require__("./node_modules/workbox-precaching/PrecacheFallbackPlugin.js");
/* import */ var _version_js__rspack_import_12 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_12_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_12);
/* import */ var _types_js__rspack_import_13 = __webpack_require__("./node_modules/workbox-precaching/_types.js");
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/













/**
 * Most consumers of this module will want to use the
 * {@link workbox-precaching.precacheAndRoute}
 * method to add assets to the cache and respond to network requests with these
 * cached assets.
 *
 * If you require more control over caching and routing, you can use the
 * {@link workbox-precaching.PrecacheController}
 * interface.
 *
 * @module workbox-precaching
 */




},
"./node_modules/workbox-precaching/matchPrecache.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  matchPrecache: () => (matchPrecache)
});
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Helper function that calls
 * {@link PrecacheController#matchPrecache} on the default
 * {@link PrecacheController} instance.
 *
 * If you are creating your own {@link PrecacheController}, then call
 * {@link PrecacheController#matchPrecache} on that instance,
 * instead of using this function.
 *
 * @param {string|Request} request The key (without revisioning parameters)
 * to look up in the precache.
 * @return {Promise<Response|undefined>}
 *
 * @memberof workbox-precaching
 */
function matchPrecache(request) {
    const precacheController = (0,_utils_getOrCreatePrecacheController_js__rspack_import_0.getOrCreatePrecacheController)();
    return precacheController.matchPrecache(request);
}



},
"./node_modules/workbox-precaching/precache.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  precache: () => (precache)
});
/* import */ var _utils_getOrCreatePrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Adds items to the precache list, removing any duplicates and
 * stores the files in the
 * {@link workbox-core.cacheNames|"precache cache"} when the service
 * worker installs.
 *
 * This method can be called multiple times.
 *
 * Please note: This method **will not** serve any of the cached files for you.
 * It only precaches files. To respond to a network request you call
 * {@link workbox-precaching.addRoute}.
 *
 * If you have a single array of files to precache, you can just call
 * {@link workbox-precaching.precacheAndRoute}.
 *
 * @param {Array<Object|string>} [entries=[]] Array of entries to precache.
 *
 * @memberof workbox-precaching
 */
function precache(entries) {
    const precacheController = (0,_utils_getOrCreatePrecacheController_js__rspack_import_0.getOrCreatePrecacheController)();
    precacheController.precache(entries);
}



},
"./node_modules/workbox-precaching/precacheAndRoute.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  precacheAndRoute: () => (precacheAndRoute)
});
/* import */ var _addRoute_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/addRoute.js");
/* import */ var _precache_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/precache.js");
/* import */ var _version_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_2_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_2);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/



/**
 * This method will add entries to the precache list and add a route to
 * respond to fetch events.
 *
 * This is a convenience method that will call
 * {@link workbox-precaching.precache} and
 * {@link workbox-precaching.addRoute} in a single call.
 *
 * @param {Array<Object|string>} entries Array of entries to precache.
 * @param {Object} [options] See the
 * {@link workbox-precaching.PrecacheRoute} options.
 *
 * @memberof workbox-precaching
 */
function precacheAndRoute(entries, options) {
    (0,_precache_js__rspack_import_1.precache)(entries);
    (0,_addRoute_js__rspack_import_0.addRoute)(options);
}



},
"./node_modules/workbox-precaching/utils/PrecacheCacheKeyPlugin.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheCacheKeyPlugin: () => (PrecacheCacheKeyPlugin)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * A plugin, designed to be used with PrecacheController, to translate URLs into
 * the corresponding cache key, based on the current revision info.
 *
 * @private
 */
class PrecacheCacheKeyPlugin {
    constructor({ precacheController }) {
        this.cacheKeyWillBeUsed = async ({ request, params, }) => {
            // Params is type any, can't change right now.
            /* eslint-disable */
            const cacheKey = (params === null || params === void 0 ? void 0 : params.cacheKey) ||
                this._precacheController.getCacheKeyForURL(request.url);
            /* eslint-enable */
            return cacheKey
                ? new Request(cacheKey, { headers: request.headers })
                : request;
        };
        this._precacheController = precacheController;
    }
}



},
"./node_modules/workbox-precaching/utils/PrecacheInstallReportPlugin.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheInstallReportPlugin: () => (PrecacheInstallReportPlugin)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * A plugin, designed to be used with PrecacheController, to determine the
 * of assets that were updated (or not updated) during the install event.
 *
 * @private
 */
class PrecacheInstallReportPlugin {
    constructor() {
        this.updatedURLs = [];
        this.notUpdatedURLs = [];
        this.handlerWillStart = async ({ request, state, }) => {
            // TODO: `state` should never be undefined...
            if (state) {
                state.originalRequest = request;
            }
        };
        this.cachedResponseWillBeUsed = async ({ event, state, cachedResponse, }) => {
            if (event.type === 'install') {
                if (state &&
                    state.originalRequest &&
                    state.originalRequest instanceof Request) {
                    // TODO: `state` should never be undefined...
                    const url = state.originalRequest.url;
                    if (cachedResponse) {
                        this.notUpdatedURLs.push(url);
                    }
                    else {
                        this.updatedURLs.push(url);
                    }
                }
            }
            return cachedResponse;
        };
    }
}



},
"./node_modules/workbox-precaching/utils/createCacheKey.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  createCacheKey: () => (createCacheKey)
});
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


// Name of the search parameter used to store revision info.
const REVISION_SEARCH_PARAM = '__WB_REVISION__';
/**
 * Converts a manifest entry into a versioned URL suitable for precaching.
 *
 * @param {Object|string} entry
 * @return {string} A URL with versioning info.
 *
 * @private
 * @memberof workbox-precaching
 */
function createCacheKey(entry) {
    if (!entry) {
        throw new workbox_core_private_WorkboxError_js__rspack_import_0.WorkboxError('add-to-cache-list-unexpected-type', { entry });
    }
    // If a precache manifest entry is a string, it's assumed to be a versioned
    // URL, like '/app.abcd1234.js'. Return as-is.
    if (typeof entry === 'string') {
        const urlObject = new URL(entry, location.href);
        return {
            cacheKey: urlObject.href,
            url: urlObject.href,
        };
    }
    const { revision, url } = entry;
    if (!url) {
        throw new workbox_core_private_WorkboxError_js__rspack_import_0.WorkboxError('add-to-cache-list-unexpected-type', { entry });
    }
    // If there's just a URL and no revision, then it's also assumed to be a
    // versioned URL.
    if (!revision) {
        const urlObject = new URL(url, location.href);
        return {
            cacheKey: urlObject.href,
            url: urlObject.href,
        };
    }
    // Otherwise, construct a properly versioned URL using the custom Workbox
    // search parameter along with the revision info.
    const cacheKeyURL = new URL(url, location.href);
    const originalURL = new URL(url, location.href);
    cacheKeyURL.searchParams.set(REVISION_SEARCH_PARAM, revision);
    return {
        cacheKey: cacheKeyURL.href,
        url: originalURL.href,
    };
}


},
"./node_modules/workbox-precaching/utils/deleteOutdatedCaches.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  deleteOutdatedCaches: () => (deleteOutdatedCaches)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

const SUBSTRING_TO_FIND = '-precache-';
/**
 * Cleans up incompatible precaches that were created by older versions of
 * Workbox, by a service worker registered under the current scope.
 *
 * This is meant to be called as part of the `activate` event.
 *
 * This should be safe to use as long as you don't include `substringToFind`
 * (defaulting to `-precache-`) in your non-precache cache names.
 *
 * @param {string} currentPrecacheName The cache name currently in use for
 * precaching. This cache won't be deleted.
 * @param {string} [substringToFind='-precache-'] Cache names which include this
 * substring will be deleted (excluding `currentPrecacheName`).
 * @return {Array<string>} A list of all the cache names that were deleted.
 *
 * @private
 * @memberof workbox-precaching
 */
const deleteOutdatedCaches = async (currentPrecacheName, substringToFind = SUBSTRING_TO_FIND) => {
    const cacheNames = await self.caches.keys();
    const cacheNamesToDelete = cacheNames.filter((cacheName) => {
        return (cacheName.includes(substringToFind) &&
            cacheName.includes(self.registration.scope) &&
            cacheName !== currentPrecacheName);
    });
    await Promise.all(cacheNamesToDelete.map((cacheName) => self.caches.delete(cacheName)));
    return cacheNamesToDelete;
};



},
"./node_modules/workbox-precaching/utils/generateURLVariations.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  generateURLVariations: () => (generateURLVariations)
});
/* import */ var _removeIgnoredSearchParams_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/utils/removeIgnoredSearchParams.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * Generator function that yields possible variations on the original URL to
 * check, one at a time.
 *
 * @param {string} url
 * @param {Object} options
 *
 * @private
 * @memberof workbox-precaching
 */
function* generateURLVariations(url, { ignoreURLParametersMatching = [/^utm_/, /^fbclid$/], directoryIndex = 'index.html', cleanURLs = true, urlManipulation, } = {}) {
    const urlObject = new URL(url, location.href);
    urlObject.hash = '';
    yield urlObject.href;
    const urlWithoutIgnoredParams = (0,_removeIgnoredSearchParams_js__rspack_import_0.removeIgnoredSearchParams)(urlObject, ignoreURLParametersMatching);
    yield urlWithoutIgnoredParams.href;
    if (directoryIndex && urlWithoutIgnoredParams.pathname.endsWith('/')) {
        const directoryURL = new URL(urlWithoutIgnoredParams.href);
        directoryURL.pathname += directoryIndex;
        yield directoryURL.href;
    }
    if (cleanURLs) {
        const cleanURL = new URL(urlWithoutIgnoredParams.href);
        cleanURL.pathname += '.html';
        yield cleanURL.href;
    }
    if (urlManipulation) {
        const additionalURLs = urlManipulation({ url: urlObject });
        for (const urlToAttempt of additionalURLs) {
            yield urlToAttempt.href;
        }
    }
}


},
"./node_modules/workbox-precaching/utils/getOrCreatePrecacheController.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getOrCreatePrecacheController: () => (getOrCreatePrecacheController)
});
/* import */ var _PrecacheController_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/PrecacheController.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


let precacheController;
/**
 * @return {PrecacheController}
 * @private
 */
const getOrCreatePrecacheController = () => {
    if (!precacheController) {
        precacheController = new _PrecacheController_js__rspack_import_0.PrecacheController();
    }
    return precacheController;
};


},
"./node_modules/workbox-precaching/utils/printCleanupDetails.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  printCleanupDetails: () => (printCleanupDetails)
});
/* import */ var workbox_core_private_logger_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * @param {string} groupTitle
 * @param {Array<string>} deletedURLs
 *
 * @private
 */
const logGroup = (groupTitle, deletedURLs) => {
    workbox_core_private_logger_js__rspack_import_0.logger.groupCollapsed(groupTitle);
    for (const url of deletedURLs) {
        workbox_core_private_logger_js__rspack_import_0.logger.log(url);
    }
    workbox_core_private_logger_js__rspack_import_0.logger.groupEnd();
};
/**
 * @param {Array<string>} deletedURLs
 *
 * @private
 * @memberof workbox-precaching
 */
function printCleanupDetails(deletedURLs) {
    const deletionCount = deletedURLs.length;
    if (deletionCount > 0) {
        workbox_core_private_logger_js__rspack_import_0.logger.groupCollapsed(`During precaching cleanup, ` +
            `${deletionCount} cached ` +
            `request${deletionCount === 1 ? ' was' : 's were'} deleted.`);
        logGroup('Deleted Cache Requests', deletedURLs);
        workbox_core_private_logger_js__rspack_import_0.logger.groupEnd();
    }
}


},
"./node_modules/workbox-precaching/utils/printInstallDetails.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  printInstallDetails: () => (printInstallDetails)
});
/* import */ var workbox_core_private_logger_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * @param {string} groupTitle
 * @param {Array<string>} urls
 *
 * @private
 */
function _nestedGroup(groupTitle, urls) {
    if (urls.length === 0) {
        return;
    }
    workbox_core_private_logger_js__rspack_import_0.logger.groupCollapsed(groupTitle);
    for (const url of urls) {
        workbox_core_private_logger_js__rspack_import_0.logger.log(url);
    }
    workbox_core_private_logger_js__rspack_import_0.logger.groupEnd();
}
/**
 * @param {Array<string>} urlsToPrecache
 * @param {Array<string>} urlsAlreadyPrecached
 *
 * @private
 * @memberof workbox-precaching
 */
function printInstallDetails(urlsToPrecache, urlsAlreadyPrecached) {
    const precachedCount = urlsToPrecache.length;
    const alreadyPrecachedCount = urlsAlreadyPrecached.length;
    if (precachedCount || alreadyPrecachedCount) {
        let message = `Precaching ${precachedCount} file${precachedCount === 1 ? '' : 's'}.`;
        if (alreadyPrecachedCount > 0) {
            message +=
                ` ${alreadyPrecachedCount} ` +
                    `file${alreadyPrecachedCount === 1 ? ' is' : 's are'} already cached.`;
        }
        workbox_core_private_logger_js__rspack_import_0.logger.groupCollapsed(message);
        _nestedGroup(`View newly precached URLs.`, urlsToPrecache);
        _nestedGroup(`View previously precached URLs.`, urlsAlreadyPrecached);
        workbox_core_private_logger_js__rspack_import_0.logger.groupEnd();
    }
}


},
"./node_modules/workbox-precaching/utils/removeIgnoredSearchParams.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  removeIgnoredSearchParams: () => (removeIgnoredSearchParams)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * Removes any URL search parameters that should be ignored.
 *
 * @param {URL} urlObject The original URL.
 * @param {Array<RegExp>} ignoreURLParametersMatching RegExps to test against
 * each search parameter name. Matches mean that the search parameter should be
 * ignored.
 * @return {URL} The URL with any ignored search parameters removed.
 *
 * @private
 * @memberof workbox-precaching
 */
function removeIgnoredSearchParams(urlObject, ignoreURLParametersMatching = []) {
    // Convert the iterable into an array at the start of the loop to make sure
    // deletion doesn't mess up iteration.
    for (const paramName of [...urlObject.searchParams.keys()]) {
        if (ignoreURLParametersMatching.some((regExp) => regExp.test(paramName))) {
            urlObject.searchParams.delete(paramName);
        }
    }
    return urlObject;
}


},
"./node_modules/workbox-routing/RegExpRoute.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  RegExpRoute: () => (RegExpRoute)
});
/* import */ var workbox_core_private_assert_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/assert.js");
/* import */ var workbox_core_private_logger_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var _Route_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-routing/Route.js");
/* import */ var _version_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_3);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/




/**
 * RegExpRoute makes it easy to create a regular expression based
 * {@link workbox-routing.Route}.
 *
 * For same-origin requests the RegExp only needs to match part of the URL. For
 * requests against third-party servers, you must define a RegExp that matches
 * the start of the URL.
 *
 * @memberof workbox-routing
 * @extends workbox-routing.Route
 */
class RegExpRoute extends _Route_js__rspack_import_2.Route {
    /**
     * If the regular expression contains
     * [capture groups]{@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp#grouping-back-references},
     * the captured values will be passed to the
     * {@link workbox-routing~handlerCallback} `params`
     * argument.
     *
     * @param {RegExp} regExp The regular expression to match against URLs.
     * @param {workbox-routing~handlerCallback} handler A callback
     * function that returns a Promise resulting in a Response.
     * @param {string} [method='GET'] The HTTP method to match the Route
     * against.
     */
    constructor(regExp, handler, method) {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isInstance(regExp, RegExp, {
                moduleName: 'workbox-routing',
                className: 'RegExpRoute',
                funcName: 'constructor',
                paramName: 'pattern',
            });
        }
        const match = ({ url }) => {
            const result = regExp.exec(url.href);
            // Return immediately if there's no match.
            if (!result) {
                return;
            }
            // Require that the match start at the first character in the URL string
            // if it's a cross-origin request.
            // See https://github.com/GoogleChrome/workbox/issues/281 for the context
            // behind this behavior.
            if (url.origin !== location.origin && result.index !== 0) {
                if (true) {
                    workbox_core_private_logger_js__rspack_import_1.logger.debug(`The regular expression '${regExp.toString()}' only partially matched ` +
                        `against the cross-origin URL '${url.toString()}'. RegExpRoute's will only ` +
                        `handle cross-origin requests if they match the entire URL.`);
                }
                return;
            }
            // If the route matches, but there aren't any capture groups defined, then
            // this will return [], which is truthy and therefore sufficient to
            // indicate a match.
            // If there are capture groups, then it will return their values.
            return result.slice(1);
        };
        super(match, handler, method);
    }
}



},
"./node_modules/workbox-routing/Route.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Route: () => (Route)
});
/* import */ var workbox_core_private_assert_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/assert.js");
/* import */ var _utils_constants_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-routing/utils/constants.js");
/* import */ var _utils_normalizeHandler_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-routing/utils/normalizeHandler.js");
/* import */ var _version_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_3_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_3);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/




/**
 * A `Route` consists of a pair of callback functions, "match" and "handler".
 * The "match" callback determine if a route should be used to "handle" a
 * request by returning a non-falsy value if it can. The "handler" callback
 * is called when there is a match and should return a Promise that resolves
 * to a `Response`.
 *
 * @memberof workbox-routing
 */
class Route {
    /**
     * Constructor for Route class.
     *
     * @param {workbox-routing~matchCallback} match
     * A callback function that determines whether the route matches a given
     * `fetch` event by returning a non-falsy value.
     * @param {workbox-routing~handlerCallback} handler A callback
     * function that returns a Promise resolving to a Response.
     * @param {string} [method='GET'] The HTTP method to match the Route
     * against.
     */
    constructor(match, handler, method = _utils_constants_js__rspack_import_1.defaultMethod) {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isType(match, 'function', {
                moduleName: 'workbox-routing',
                className: 'Route',
                funcName: 'constructor',
                paramName: 'match',
            });
            if (method) {
                workbox_core_private_assert_js__rspack_import_0.assert.isOneOf(method, _utils_constants_js__rspack_import_1.validMethods, { paramName: 'method' });
            }
        }
        // These values are referenced directly by Router so cannot be
        // altered by minificaton.
        this.handler = (0,_utils_normalizeHandler_js__rspack_import_2.normalizeHandler)(handler);
        this.match = match;
        this.method = method;
    }
    /**
     *
     * @param {workbox-routing-handlerCallback} handler A callback
     * function that returns a Promise resolving to a Response
     */
    setCatchHandler(handler) {
        this.catchHandler = (0,_utils_normalizeHandler_js__rspack_import_2.normalizeHandler)(handler);
    }
}



},
"./node_modules/workbox-routing/Router.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Router: () => (Router)
});
/* import */ var workbox_core_private_assert_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/assert.js");
/* import */ var workbox_core_private_getFriendlyURL_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/getFriendlyURL.js");
/* import */ var _utils_constants_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-routing/utils/constants.js");
/* import */ var workbox_core_private_logger_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var _utils_normalizeHandler_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-routing/utils/normalizeHandler.js");
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var _version_js__rspack_import_6 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_6_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_6);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/







/**
 * The Router can be used to process a `FetchEvent` using one or more
 * {@link workbox-routing.Route}, responding with a `Response` if
 * a matching route exists.
 *
 * If no route matches a given a request, the Router will use a "default"
 * handler if one is defined.
 *
 * Should the matching Route throw an error, the Router will use a "catch"
 * handler if one is defined to gracefully deal with issues and respond with a
 * Request.
 *
 * If a request matches multiple routes, the **earliest** registered route will
 * be used to respond to the request.
 *
 * @memberof workbox-routing
 */
class Router {
    /**
     * Initializes a new Router.
     */
    constructor() {
        this._routes = new Map();
        this._defaultHandlerMap = new Map();
    }
    /**
     * @return {Map<string, Array<workbox-routing.Route>>} routes A `Map` of HTTP
     * method name ('GET', etc.) to an array of all the corresponding `Route`
     * instances that are registered.
     */
    get routes() {
        return this._routes;
    }
    /**
     * Adds a fetch event listener to respond to events when a route matches
     * the event's request.
     */
    addFetchListener() {
        // See https://github.com/Microsoft/TypeScript/issues/28357#issuecomment-436484705
        self.addEventListener('fetch', ((event) => {
            const { request } = event;
            const responsePromise = this.handleRequest({ request, event });
            if (responsePromise) {
                event.respondWith(responsePromise);
            }
        }));
    }
    /**
     * Adds a message event listener for URLs to cache from the window.
     * This is useful to cache resources loaded on the page prior to when the
     * service worker started controlling it.
     *
     * The format of the message data sent from the window should be as follows.
     * Where the `urlsToCache` array may consist of URL strings or an array of
     * URL string + `requestInit` object (the same as you'd pass to `fetch()`).
     *
     * ```
     * {
     *   type: 'CACHE_URLS',
     *   payload: {
     *     urlsToCache: [
     *       './script1.js',
     *       './script2.js',
     *       ['./script3.js', {mode: 'no-cors'}],
     *     ],
     *   },
     * }
     * ```
     */
    addCacheListener() {
        // See https://github.com/Microsoft/TypeScript/issues/28357#issuecomment-436484705
        self.addEventListener('message', ((event) => {
            // event.data is type 'any'
            // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
            if (event.data && event.data.type === 'CACHE_URLS') {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                const { payload } = event.data;
                if (true) {
                    workbox_core_private_logger_js__rspack_import_3.logger.debug(`Caching URLs from the window`, payload.urlsToCache);
                }
                const requestPromises = Promise.all(payload.urlsToCache.map((entry) => {
                    if (typeof entry === 'string') {
                        entry = [entry];
                    }
                    const request = new Request(...entry);
                    return this.handleRequest({ request, event });
                    // TODO(philipwalton): TypeScript errors without this typecast for
                    // some reason (probably a bug). The real type here should work but
                    // doesn't: `Array<Promise<Response> | undefined>`.
                })); // TypeScript
                event.waitUntil(requestPromises);
                // If a MessageChannel was used, reply to the message on success.
                if (event.ports && event.ports[0]) {
                    void requestPromises.then(() => event.ports[0].postMessage(true));
                }
            }
        }));
    }
    /**
     * Apply the routing rules to a FetchEvent object to get a Response from an
     * appropriate Route's handler.
     *
     * @param {Object} options
     * @param {Request} options.request The request to handle.
     * @param {ExtendableEvent} options.event The event that triggered the
     *     request.
     * @return {Promise<Response>|undefined} A promise is returned if a
     *     registered route can handle the request. If there is no matching
     *     route and there's no `defaultHandler`, `undefined` is returned.
     */
    handleRequest({ request, event, }) {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isInstance(request, Request, {
                moduleName: 'workbox-routing',
                className: 'Router',
                funcName: 'handleRequest',
                paramName: 'options.request',
            });
        }
        const url = new URL(request.url, location.href);
        if (!url.protocol.startsWith('http')) {
            if (true) {
                workbox_core_private_logger_js__rspack_import_3.logger.debug(`Workbox Router only supports URLs that start with 'http'.`);
            }
            return;
        }
        const sameOrigin = url.origin === location.origin;
        const { params, route } = this.findMatchingRoute({
            event,
            request,
            sameOrigin,
            url,
        });
        let handler = route && route.handler;
        const debugMessages = [];
        if (true) {
            if (handler) {
                debugMessages.push([`Found a route to handle this request:`, route]);
                if (params) {
                    debugMessages.push([
                        `Passing the following params to the route's handler:`,
                        params,
                    ]);
                }
            }
        }
        // If we don't have a handler because there was no matching route, then
        // fall back to defaultHandler if that's defined.
        const method = request.method;
        if (!handler && this._defaultHandlerMap.has(method)) {
            if (true) {
                debugMessages.push(`Failed to find a matching route. Falling ` +
                    `back to the default handler for ${method}.`);
            }
            handler = this._defaultHandlerMap.get(method);
        }
        if (!handler) {
            if (true) {
                // No handler so Workbox will do nothing. If logs is set of debug
                // i.e. verbose, we should print out this information.
                workbox_core_private_logger_js__rspack_import_3.logger.debug(`No route found for: ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_1.getFriendlyURL)(url)}`);
            }
            return;
        }
        if (true) {
            // We have a handler, meaning Workbox is going to handle the route.
            // print the routing details to the console.
            workbox_core_private_logger_js__rspack_import_3.logger.groupCollapsed(`Router is responding to: ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_1.getFriendlyURL)(url)}`);
            debugMessages.forEach((msg) => {
                if (Array.isArray(msg)) {
                    workbox_core_private_logger_js__rspack_import_3.logger.log(...msg);
                }
                else {
                    workbox_core_private_logger_js__rspack_import_3.logger.log(msg);
                }
            });
            workbox_core_private_logger_js__rspack_import_3.logger.groupEnd();
        }
        // Wrap in try and catch in case the handle method throws a synchronous
        // error. It should still callback to the catch handler.
        let responsePromise;
        try {
            responsePromise = handler.handle({ url, request, event, params });
        }
        catch (err) {
            responsePromise = Promise.reject(err);
        }
        // Get route's catch handler, if it exists
        const catchHandler = route && route.catchHandler;
        if (responsePromise instanceof Promise &&
            (this._catchHandler || catchHandler)) {
            responsePromise = responsePromise.catch(async (err) => {
                // If there's a route catch handler, process that first
                if (catchHandler) {
                    if (true) {
                        // Still include URL here as it will be async from the console group
                        // and may not make sense without the URL
                        workbox_core_private_logger_js__rspack_import_3.logger.groupCollapsed(`Error thrown when responding to: ` +
                            ` ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_1.getFriendlyURL)(url)}. Falling back to route's Catch Handler.`);
                        workbox_core_private_logger_js__rspack_import_3.logger.error(`Error thrown by:`, route);
                        workbox_core_private_logger_js__rspack_import_3.logger.error(err);
                        workbox_core_private_logger_js__rspack_import_3.logger.groupEnd();
                    }
                    try {
                        return await catchHandler.handle({ url, request, event, params });
                    }
                    catch (catchErr) {
                        if (catchErr instanceof Error) {
                            err = catchErr;
                        }
                    }
                }
                if (this._catchHandler) {
                    if (true) {
                        // Still include URL here as it will be async from the console group
                        // and may not make sense without the URL
                        workbox_core_private_logger_js__rspack_import_3.logger.groupCollapsed(`Error thrown when responding to: ` +
                            ` ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_1.getFriendlyURL)(url)}. Falling back to global Catch Handler.`);
                        workbox_core_private_logger_js__rspack_import_3.logger.error(`Error thrown by:`, route);
                        workbox_core_private_logger_js__rspack_import_3.logger.error(err);
                        workbox_core_private_logger_js__rspack_import_3.logger.groupEnd();
                    }
                    return this._catchHandler.handle({ url, request, event });
                }
                throw err;
            });
        }
        return responsePromise;
    }
    /**
     * Checks a request and URL (and optionally an event) against the list of
     * registered routes, and if there's a match, returns the corresponding
     * route along with any params generated by the match.
     *
     * @param {Object} options
     * @param {URL} options.url
     * @param {boolean} options.sameOrigin The result of comparing `url.origin`
     *     against the current origin.
     * @param {Request} options.request The request to match.
     * @param {Event} options.event The corresponding event.
     * @return {Object} An object with `route` and `params` properties.
     *     They are populated if a matching route was found or `undefined`
     *     otherwise.
     */
    findMatchingRoute({ url, sameOrigin, request, event, }) {
        const routes = this._routes.get(request.method) || [];
        for (const route of routes) {
            let params;
            // route.match returns type any, not possible to change right now.
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
            const matchResult = route.match({ url, sameOrigin, request, event });
            if (matchResult) {
                if (true) {
                    // Warn developers that using an async matchCallback is almost always
                    // not the right thing to do.
                    if (matchResult instanceof Promise) {
                        workbox_core_private_logger_js__rspack_import_3.logger.warn(`While routing ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_1.getFriendlyURL)(url)}, an async ` +
                            `matchCallback function was used. Please convert the ` +
                            `following route to use a synchronous matchCallback function:`, route);
                    }
                }
                // See https://github.com/GoogleChrome/workbox/issues/2079
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                params = matchResult;
                if (Array.isArray(params) && params.length === 0) {
                    // Instead of passing an empty array in as params, use undefined.
                    params = undefined;
                }
                else if (matchResult.constructor === Object && // eslint-disable-line
                    Object.keys(matchResult).length === 0) {
                    // Instead of passing an empty object in as params, use undefined.
                    params = undefined;
                }
                else if (typeof matchResult === 'boolean') {
                    // For the boolean value true (rather than just something truth-y),
                    // don't set params.
                    // See https://github.com/GoogleChrome/workbox/pull/2134#issuecomment-513924353
                    params = undefined;
                }
                // Return early if have a match.
                return { route, params };
            }
        }
        // If no match was found above, return and empty object.
        return {};
    }
    /**
     * Define a default `handler` that's called when no routes explicitly
     * match the incoming request.
     *
     * Each HTTP method ('GET', 'POST', etc.) gets its own default handler.
     *
     * Without a default handler, unmatched requests will go against the
     * network as if there were no service worker present.
     *
     * @param {workbox-routing~handlerCallback} handler A callback
     * function that returns a Promise resulting in a Response.
     * @param {string} [method='GET'] The HTTP method to associate with this
     * default handler. Each method has its own default.
     */
    setDefaultHandler(handler, method = _utils_constants_js__rspack_import_2.defaultMethod) {
        this._defaultHandlerMap.set(method, (0,_utils_normalizeHandler_js__rspack_import_4.normalizeHandler)(handler));
    }
    /**
     * If a Route throws an error while handling a request, this `handler`
     * will be called and given a chance to provide a response.
     *
     * @param {workbox-routing~handlerCallback} handler A callback
     * function that returns a Promise resulting in a Response.
     */
    setCatchHandler(handler) {
        this._catchHandler = (0,_utils_normalizeHandler_js__rspack_import_4.normalizeHandler)(handler);
    }
    /**
     * Registers a route with the router.
     *
     * @param {workbox-routing.Route} route The route to register.
     */
    registerRoute(route) {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isType(route, 'object', {
                moduleName: 'workbox-routing',
                className: 'Router',
                funcName: 'registerRoute',
                paramName: 'route',
            });
            workbox_core_private_assert_js__rspack_import_0.assert.hasMethod(route, 'match', {
                moduleName: 'workbox-routing',
                className: 'Router',
                funcName: 'registerRoute',
                paramName: 'route',
            });
            workbox_core_private_assert_js__rspack_import_0.assert.isType(route.handler, 'object', {
                moduleName: 'workbox-routing',
                className: 'Router',
                funcName: 'registerRoute',
                paramName: 'route',
            });
            workbox_core_private_assert_js__rspack_import_0.assert.hasMethod(route.handler, 'handle', {
                moduleName: 'workbox-routing',
                className: 'Router',
                funcName: 'registerRoute',
                paramName: 'route.handler',
            });
            workbox_core_private_assert_js__rspack_import_0.assert.isType(route.method, 'string', {
                moduleName: 'workbox-routing',
                className: 'Router',
                funcName: 'registerRoute',
                paramName: 'route.method',
            });
        }
        if (!this._routes.has(route.method)) {
            this._routes.set(route.method, []);
        }
        // Give precedence to all of the earlier routes by adding this additional
        // route to the end of the array.
        this._routes.get(route.method).push(route);
    }
    /**
     * Unregisters a route with the router.
     *
     * @param {workbox-routing.Route} route The route to unregister.
     */
    unregisterRoute(route) {
        if (!this._routes.has(route.method)) {
            throw new workbox_core_private_WorkboxError_js__rspack_import_5.WorkboxError('unregister-route-but-not-found-with-method', {
                method: route.method,
            });
        }
        const routeIndex = this._routes.get(route.method).indexOf(route);
        if (routeIndex > -1) {
            this._routes.get(route.method).splice(routeIndex, 1);
        }
        else {
            throw new workbox_core_private_WorkboxError_js__rspack_import_5.WorkboxError('unregister-route-route-not-registered');
        }
    }
}



},
"./node_modules/workbox-routing/_version.js"() {

// @ts-ignore
try {
    self['workbox:routing:7.4.0'] && _();
}
catch (e) { }


},
"./node_modules/workbox-routing/registerRoute.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  registerRoute: () => (registerRoute)
});
/* import */ var workbox_core_private_logger_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var _Route_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-routing/Route.js");
/* import */ var _RegExpRoute_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-routing/RegExpRoute.js");
/* import */ var _utils_getOrCreateDefaultRouter_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-routing/utils/getOrCreateDefaultRouter.js");
/* import */ var _version_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_5_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_5);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/






/**
 * Easily register a RegExp, string, or function with a caching
 * strategy to a singleton Router instance.
 *
 * This method will generate a Route for you if needed and
 * call {@link workbox-routing.Router#registerRoute}.
 *
 * @param {RegExp|string|workbox-routing.Route~matchCallback|workbox-routing.Route} capture
 * If the capture param is a `Route`, all other arguments will be ignored.
 * @param {workbox-routing~handlerCallback} [handler] A callback
 * function that returns a Promise resulting in a Response. This parameter
 * is required if `capture` is not a `Route` object.
 * @param {string} [method='GET'] The HTTP method to match the Route
 * against.
 * @return {workbox-routing.Route} The generated `Route`.
 *
 * @memberof workbox-routing
 */
function registerRoute(capture, handler, method) {
    let route;
    if (typeof capture === 'string') {
        const captureUrl = new URL(capture, location.href);
        if (true) {
            if (!(capture.startsWith('/') || capture.startsWith('http'))) {
                throw new workbox_core_private_WorkboxError_js__rspack_import_1.WorkboxError('invalid-string', {
                    moduleName: 'workbox-routing',
                    funcName: 'registerRoute',
                    paramName: 'capture',
                });
            }
            // We want to check if Express-style wildcards are in the pathname only.
            // TODO: Remove this log message in v4.
            const valueToCheck = capture.startsWith('http')
                ? captureUrl.pathname
                : capture;
            // See https://github.com/pillarjs/path-to-regexp#parameters
            const wildcards = '[*:?+]';
            if (new RegExp(`${wildcards}`).exec(valueToCheck)) {
                workbox_core_private_logger_js__rspack_import_0.logger.debug(`The '$capture' parameter contains an Express-style wildcard ` +
                    `character (${wildcards}). Strings are now always interpreted as ` +
                    `exact matches; use a RegExp for partial or wildcard matches.`);
            }
        }
        const matchCallback = ({ url }) => {
            if (true) {
                if (url.pathname === captureUrl.pathname &&
                    url.origin !== captureUrl.origin) {
                    workbox_core_private_logger_js__rspack_import_0.logger.debug(`${capture} only partially matches the cross-origin URL ` +
                        `${url.toString()}. This route will only handle cross-origin requests ` +
                        `if they match the entire URL.`);
                }
            }
            return url.href === captureUrl.href;
        };
        // If `capture` is a string then `handler` and `method` must be present.
        route = new _Route_js__rspack_import_2.Route(matchCallback, handler, method);
    }
    else if (capture instanceof RegExp) {
        // If `capture` is a `RegExp` then `handler` and `method` must be present.
        route = new _RegExpRoute_js__rspack_import_3.RegExpRoute(capture, handler, method);
    }
    else if (typeof capture === 'function') {
        // If `capture` is a function then `handler` and `method` must be present.
        route = new _Route_js__rspack_import_2.Route(capture, handler, method);
    }
    else if (capture instanceof _Route_js__rspack_import_2.Route) {
        route = capture;
    }
    else {
        throw new workbox_core_private_WorkboxError_js__rspack_import_1.WorkboxError('unsupported-route-type', {
            moduleName: 'workbox-routing',
            funcName: 'registerRoute',
            paramName: 'capture',
        });
    }
    const defaultRouter = (0,_utils_getOrCreateDefaultRouter_js__rspack_import_4.getOrCreateDefaultRouter)();
    defaultRouter.registerRoute(route);
    return route;
}



},
"./node_modules/workbox-routing/utils/constants.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  defaultMethod: () => (defaultMethod),
  validMethods: () => (validMethods)
});
/* import */ var _version_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_0);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/

/**
 * The default HTTP method, 'GET', used when there's no specific method
 * configured for a route.
 *
 * @type {string}
 *
 * @private
 */
const defaultMethod = 'GET';
/**
 * The list of valid HTTP methods associated with requests that could be routed.
 *
 * @type {Array<string>}
 *
 * @private
 */
const validMethods = [
    'DELETE',
    'GET',
    'HEAD',
    'PATCH',
    'POST',
    'PUT',
];


},
"./node_modules/workbox-routing/utils/getOrCreateDefaultRouter.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  getOrCreateDefaultRouter: () => (getOrCreateDefaultRouter)
});
/* import */ var _Router_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-routing/Router.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2019 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


let defaultRouter;
/**
 * Creates a new, singleton Router instance if one does not exist. If one
 * does already exist, that instance is returned.
 *
 * @private
 * @return {Router}
 */
const getOrCreateDefaultRouter = () => {
    if (!defaultRouter) {
        defaultRouter = new _Router_js__rspack_import_0.Router();
        // The helpers that use the default Router assume these listeners exist.
        defaultRouter.addFetchListener();
        defaultRouter.addCacheListener();
    }
    return defaultRouter;
};


},
"./node_modules/workbox-routing/utils/normalizeHandler.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  normalizeHandler: () => (normalizeHandler)
});
/* import */ var workbox_core_private_assert_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/assert.js");
/* import */ var _version_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-routing/_version.js");
/* import */ var _version_js__rspack_import_1_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_1);
/*
  Copyright 2018 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/


/**
 * @param {function()|Object} handler Either a function, or an object with a
 * 'handle' method.
 * @return {Object} An object with a handle method.
 *
 * @private
 */
const normalizeHandler = (handler) => {
    if (handler && typeof handler === 'object') {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.hasMethod(handler, 'handle', {
                moduleName: 'workbox-routing',
                className: 'Route',
                funcName: 'constructor',
                paramName: 'handler',
            });
        }
        return handler;
    }
    else {
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isType(handler, 'function', {
                moduleName: 'workbox-routing',
                className: 'Route',
                funcName: 'constructor',
                paramName: 'handler',
            });
        }
        return { handle: handler };
    }
};


},
"./node_modules/workbox-strategies/Strategy.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  Strategy: () => (Strategy)
});
/* import */ var workbox_core_private_cacheNames_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/cacheNames.js");
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var workbox_core_private_logger_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var workbox_core_private_getFriendlyURL_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-core/_private/getFriendlyURL.js");
/* import */ var _StrategyHandler_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-strategies/StrategyHandler.js");
/* import */ var _version_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-strategies/_version.js");
/* import */ var _version_js__rspack_import_5_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_5);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/






/**
 * An abstract base class that all other strategy classes must extend from:
 *
 * @memberof workbox-strategies
 */
class Strategy {
    /**
     * Creates a new instance of the strategy and sets all documented option
     * properties as public instance properties.
     *
     * Note: if a custom strategy class extends the base Strategy class and does
     * not need more than these properties, it does not need to define its own
     * constructor.
     *
     * @param {Object} [options]
     * @param {string} [options.cacheName] Cache name to store and retrieve
     * requests. Defaults to the cache names provided by
     * {@link workbox-core.cacheNames}.
     * @param {Array<Object>} [options.plugins] [Plugins]{@link https://developers.google.com/web/tools/workbox/guides/using-plugins}
     * to use in conjunction with this caching strategy.
     * @param {Object} [options.fetchOptions] Values passed along to the
     * [`init`](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch#Parameters)
     * of [non-navigation](https://github.com/GoogleChrome/workbox/issues/1796)
     * `fetch()` requests made by this strategy.
     * @param {Object} [options.matchOptions] The
     * [`CacheQueryOptions`]{@link https://w3c.github.io/ServiceWorker/#dictdef-cachequeryoptions}
     * for any `cache.match()` or `cache.put()` calls made by this strategy.
     */
    constructor(options = {}) {
        /**
         * Cache name to store and retrieve
         * requests. Defaults to the cache names provided by
         * {@link workbox-core.cacheNames}.
         *
         * @type {string}
         */
        this.cacheName = workbox_core_private_cacheNames_js__rspack_import_0.cacheNames.getRuntimeName(options.cacheName);
        /**
         * The list
         * [Plugins]{@link https://developers.google.com/web/tools/workbox/guides/using-plugins}
         * used by this strategy.
         *
         * @type {Array<Object>}
         */
        this.plugins = options.plugins || [];
        /**
         * Values passed along to the
         * [`init`]{@link https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch#Parameters}
         * of all fetch() requests made by this strategy.
         *
         * @type {Object}
         */
        this.fetchOptions = options.fetchOptions;
        /**
         * The
         * [`CacheQueryOptions`]{@link https://w3c.github.io/ServiceWorker/#dictdef-cachequeryoptions}
         * for any `cache.match()` or `cache.put()` calls made by this strategy.
         *
         * @type {Object}
         */
        this.matchOptions = options.matchOptions;
    }
    /**
     * Perform a request strategy and returns a `Promise` that will resolve with
     * a `Response`, invoking all relevant plugin callbacks.
     *
     * When a strategy instance is registered with a Workbox
     * {@link workbox-routing.Route}, this method is automatically
     * called when the route matches.
     *
     * Alternatively, this method can be used in a standalone `FetchEvent`
     * listener by passing it to `event.respondWith()`.
     *
     * @param {FetchEvent|Object} options A `FetchEvent` or an object with the
     *     properties listed below.
     * @param {Request|string} options.request A request to run this strategy for.
     * @param {ExtendableEvent} options.event The event associated with the
     *     request.
     * @param {URL} [options.url]
     * @param {*} [options.params]
     */
    handle(options) {
        const [responseDone] = this.handleAll(options);
        return responseDone;
    }
    /**
     * Similar to {@link workbox-strategies.Strategy~handle}, but
     * instead of just returning a `Promise` that resolves to a `Response` it
     * it will return an tuple of `[response, done]` promises, where the former
     * (`response`) is equivalent to what `handle()` returns, and the latter is a
     * Promise that will resolve once any promises that were added to
     * `event.waitUntil()` as part of performing the strategy have completed.
     *
     * You can await the `done` promise to ensure any extra work performed by
     * the strategy (usually caching responses) completes successfully.
     *
     * @param {FetchEvent|Object} options A `FetchEvent` or an object with the
     *     properties listed below.
     * @param {Request|string} options.request A request to run this strategy for.
     * @param {ExtendableEvent} options.event The event associated with the
     *     request.
     * @param {URL} [options.url]
     * @param {*} [options.params]
     * @return {Array<Promise>} A tuple of [response, done]
     *     promises that can be used to determine when the response resolves as
     *     well as when the handler has completed all its work.
     */
    handleAll(options) {
        // Allow for flexible options to be passed.
        if (options instanceof FetchEvent) {
            options = {
                event: options,
                request: options.request,
            };
        }
        const event = options.event;
        const request = typeof options.request === 'string'
            ? new Request(options.request)
            : options.request;
        const params = 'params' in options ? options.params : undefined;
        const handler = new _StrategyHandler_js__rspack_import_4.StrategyHandler(this, { event, request, params });
        const responseDone = this._getResponse(handler, request, event);
        const handlerDone = this._awaitComplete(responseDone, handler, request, event);
        // Return an array of promises, suitable for use with Promise.all().
        return [responseDone, handlerDone];
    }
    async _getResponse(handler, request, event) {
        await handler.runCallbacks('handlerWillStart', { event, request });
        let response = undefined;
        try {
            response = await this._handle(request, handler);
            // The "official" Strategy subclasses all throw this error automatically,
            // but in case a third-party Strategy doesn't, ensure that we have a
            // consistent failure when there's no response or an error response.
            if (!response || response.type === 'error') {
                throw new workbox_core_private_WorkboxError_js__rspack_import_1.WorkboxError('no-response', { url: request.url });
            }
        }
        catch (error) {
            if (error instanceof Error) {
                for (const callback of handler.iterateCallbacks('handlerDidError')) {
                    response = await callback({ error, event, request });
                    if (response) {
                        break;
                    }
                }
            }
            if (!response) {
                throw error;
            }
            else if (true) {
                workbox_core_private_logger_js__rspack_import_2.logger.log(`While responding to '${(0,workbox_core_private_getFriendlyURL_js__rspack_import_3.getFriendlyURL)(request.url)}', ` +
                    `an ${error instanceof Error ? error.toString() : ''} error occurred. Using a fallback response provided by ` +
                    `a handlerDidError plugin.`);
            }
        }
        for (const callback of handler.iterateCallbacks('handlerWillRespond')) {
            response = await callback({ event, request, response });
        }
        return response;
    }
    async _awaitComplete(responseDone, handler, request, event) {
        let response;
        let error;
        try {
            response = await responseDone;
        }
        catch (error) {
            // Ignore errors, as response errors should be caught via the `response`
            // promise above. The `done` promise will only throw for errors in
            // promises passed to `handler.waitUntil()`.
        }
        try {
            await handler.runCallbacks('handlerDidRespond', {
                event,
                request,
                response,
            });
            await handler.doneWaiting();
        }
        catch (waitUntilError) {
            if (waitUntilError instanceof Error) {
                error = waitUntilError;
            }
        }
        await handler.runCallbacks('handlerDidComplete', {
            event,
            request,
            response,
            error: error,
        });
        handler.destroy();
        if (error) {
            throw error;
        }
    }
}

/**
 * Classes extending the `Strategy` based class should implement this method,
 * and leverage the {@link workbox-strategies.StrategyHandler}
 * arg to perform all fetching and cache logic, which will ensure all relevant
 * cache, cache options, fetch options and plugins are used (per the current
 * strategy instance).
 *
 * @name _handle
 * @instance
 * @abstract
 * @function
 * @param {Request} request
 * @param {workbox-strategies.StrategyHandler} handler
 * @return {Promise<Response>}
 *
 * @memberof workbox-strategies.Strategy
 */


},
"./node_modules/workbox-strategies/StrategyHandler.js"(__unused_rspack_module, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  StrategyHandler: () => (StrategyHandler)
});
/* import */ var workbox_core_private_assert_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-core/_private/assert.js");
/* import */ var workbox_core_private_cacheMatchIgnoreParams_js__rspack_import_1 = __webpack_require__("./node_modules/workbox-core/_private/cacheMatchIgnoreParams.js");
/* import */ var workbox_core_private_Deferred_js__rspack_import_2 = __webpack_require__("./node_modules/workbox-core/_private/Deferred.js");
/* import */ var workbox_core_private_executeQuotaErrorCallbacks_js__rspack_import_3 = __webpack_require__("./node_modules/workbox-core/_private/executeQuotaErrorCallbacks.js");
/* import */ var workbox_core_private_getFriendlyURL_js__rspack_import_4 = __webpack_require__("./node_modules/workbox-core/_private/getFriendlyURL.js");
/* import */ var workbox_core_private_logger_js__rspack_import_5 = __webpack_require__("./node_modules/workbox-core/_private/logger.js");
/* import */ var workbox_core_private_timeout_js__rspack_import_6 = __webpack_require__("./node_modules/workbox-core/_private/timeout.js");
/* import */ var workbox_core_private_WorkboxError_js__rspack_import_7 = __webpack_require__("./node_modules/workbox-core/_private/WorkboxError.js");
/* import */ var _version_js__rspack_import_8 = __webpack_require__("./node_modules/workbox-strategies/_version.js");
/* import */ var _version_js__rspack_import_8_default = /*#__PURE__*/__webpack_require__.n(_version_js__rspack_import_8);
/*
  Copyright 2020 Google LLC

  Use of this source code is governed by an MIT-style
  license that can be found in the LICENSE file or at
  https://opensource.org/licenses/MIT.
*/









function toRequest(input) {
    return typeof input === 'string' ? new Request(input) : input;
}
/**
 * A class created every time a Strategy instance calls
 * {@link workbox-strategies.Strategy~handle} or
 * {@link workbox-strategies.Strategy~handleAll} that wraps all fetch and
 * cache actions around plugin callbacks and keeps track of when the strategy
 * is "done" (i.e. all added `event.waitUntil()` promises have resolved).
 *
 * @memberof workbox-strategies
 */
class StrategyHandler {
    /**
     * Creates a new instance associated with the passed strategy and event
     * that's handling the request.
     *
     * The constructor also initializes the state that will be passed to each of
     * the plugins handling this request.
     *
     * @param {workbox-strategies.Strategy} strategy
     * @param {Object} options
     * @param {Request|string} options.request A request to run this strategy for.
     * @param {ExtendableEvent} options.event The event associated with the
     *     request.
     * @param {URL} [options.url]
     * @param {*} [options.params] The return value from the
     *     {@link workbox-routing~matchCallback} (if applicable).
     */
    constructor(strategy, options) {
        this._cacheKeys = {};
        /**
         * The request the strategy is performing (passed to the strategy's
         * `handle()` or `handleAll()` method).
         * @name request
         * @instance
         * @type {Request}
         * @memberof workbox-strategies.StrategyHandler
         */
        /**
         * The event associated with this request.
         * @name event
         * @instance
         * @type {ExtendableEvent}
         * @memberof workbox-strategies.StrategyHandler
         */
        /**
         * A `URL` instance of `request.url` (if passed to the strategy's
         * `handle()` or `handleAll()` method).
         * Note: the `url` param will be present if the strategy was invoked
         * from a workbox `Route` object.
         * @name url
         * @instance
         * @type {URL|undefined}
         * @memberof workbox-strategies.StrategyHandler
         */
        /**
         * A `param` value (if passed to the strategy's
         * `handle()` or `handleAll()` method).
         * Note: the `param` param will be present if the strategy was invoked
         * from a workbox `Route` object and the
         * {@link workbox-routing~matchCallback} returned
         * a truthy value (it will be that value).
         * @name params
         * @instance
         * @type {*|undefined}
         * @memberof workbox-strategies.StrategyHandler
         */
        if (true) {
            workbox_core_private_assert_js__rspack_import_0.assert.isInstance(options.event, ExtendableEvent, {
                moduleName: 'workbox-strategies',
                className: 'StrategyHandler',
                funcName: 'constructor',
                paramName: 'options.event',
            });
        }
        Object.assign(this, options);
        this.event = options.event;
        this._strategy = strategy;
        this._handlerDeferred = new workbox_core_private_Deferred_js__rspack_import_2.Deferred();
        this._extendLifetimePromises = [];
        // Copy the plugins list (since it's mutable on the strategy),
        // so any mutations don't affect this handler instance.
        this._plugins = [...strategy.plugins];
        this._pluginStateMap = new Map();
        for (const plugin of this._plugins) {
            this._pluginStateMap.set(plugin, {});
        }
        this.event.waitUntil(this._handlerDeferred.promise);
    }
    /**
     * Fetches a given request (and invokes any applicable plugin callback
     * methods) using the `fetchOptions` (for non-navigation requests) and
     * `plugins` defined on the `Strategy` object.
     *
     * The following plugin lifecycle methods are invoked when using this method:
     * - `requestWillFetch()`
     * - `fetchDidSucceed()`
     * - `fetchDidFail()`
     *
     * @param {Request|string} input The URL or request to fetch.
     * @return {Promise<Response>}
     */
    async fetch(input) {
        const { event } = this;
        let request = toRequest(input);
        if (request.mode === 'navigate' &&
            event instanceof FetchEvent &&
            event.preloadResponse) {
            const possiblePreloadResponse = (await event.preloadResponse);
            if (possiblePreloadResponse) {
                if (true) {
                    workbox_core_private_logger_js__rspack_import_5.logger.log(`Using a preloaded navigation response for ` +
                        `'${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(request.url)}'`);
                }
                return possiblePreloadResponse;
            }
        }
        // If there is a fetchDidFail plugin, we need to save a clone of the
        // original request before it's either modified by a requestWillFetch
        // plugin or before the original request's body is consumed via fetch().
        const originalRequest = this.hasCallback('fetchDidFail')
            ? request.clone()
            : null;
        try {
            for (const cb of this.iterateCallbacks('requestWillFetch')) {
                request = await cb({ request: request.clone(), event });
            }
        }
        catch (err) {
            if (err instanceof Error) {
                throw new workbox_core_private_WorkboxError_js__rspack_import_7.WorkboxError('plugin-error-request-will-fetch', {
                    thrownErrorMessage: err.message,
                });
            }
        }
        // The request can be altered by plugins with `requestWillFetch` making
        // the original request (most likely from a `fetch` event) different
        // from the Request we make. Pass both to `fetchDidFail` to aid debugging.
        const pluginFilteredRequest = request.clone();
        try {
            let fetchResponse;
            // See https://github.com/GoogleChrome/workbox/issues/1796
            fetchResponse = await fetch(request, request.mode === 'navigate' ? undefined : this._strategy.fetchOptions);
            if (true) {
                workbox_core_private_logger_js__rspack_import_5.logger.debug(`Network request for ` +
                    `'${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(request.url)}' returned a response with ` +
                    `status '${fetchResponse.status}'.`);
            }
            for (const callback of this.iterateCallbacks('fetchDidSucceed')) {
                fetchResponse = await callback({
                    event,
                    request: pluginFilteredRequest,
                    response: fetchResponse,
                });
            }
            return fetchResponse;
        }
        catch (error) {
            if (true) {
                workbox_core_private_logger_js__rspack_import_5.logger.log(`Network request for ` +
                    `'${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(request.url)}' threw an error.`, error);
            }
            // `originalRequest` will only exist if a `fetchDidFail` callback
            // is being used (see above).
            if (originalRequest) {
                await this.runCallbacks('fetchDidFail', {
                    error: error,
                    event,
                    originalRequest: originalRequest.clone(),
                    request: pluginFilteredRequest.clone(),
                });
            }
            throw error;
        }
    }
    /**
     * Calls `this.fetch()` and (in the background) runs `this.cachePut()` on
     * the response generated by `this.fetch()`.
     *
     * The call to `this.cachePut()` automatically invokes `this.waitUntil()`,
     * so you do not have to manually call `waitUntil()` on the event.
     *
     * @param {Request|string} input The request or URL to fetch and cache.
     * @return {Promise<Response>}
     */
    async fetchAndCachePut(input) {
        const response = await this.fetch(input);
        const responseClone = response.clone();
        void this.waitUntil(this.cachePut(input, responseClone));
        return response;
    }
    /**
     * Matches a request from the cache (and invokes any applicable plugin
     * callback methods) using the `cacheName`, `matchOptions`, and `plugins`
     * defined on the strategy object.
     *
     * The following plugin lifecycle methods are invoked when using this method:
     * - cacheKeyWillBeUsed()
     * - cachedResponseWillBeUsed()
     *
     * @param {Request|string} key The Request or URL to use as the cache key.
     * @return {Promise<Response|undefined>} A matching response, if found.
     */
    async cacheMatch(key) {
        const request = toRequest(key);
        let cachedResponse;
        const { cacheName, matchOptions } = this._strategy;
        const effectiveRequest = await this.getCacheKey(request, 'read');
        const multiMatchOptions = Object.assign(Object.assign({}, matchOptions), { cacheName });
        cachedResponse = await caches.match(effectiveRequest, multiMatchOptions);
        if (true) {
            if (cachedResponse) {
                workbox_core_private_logger_js__rspack_import_5.logger.debug(`Found a cached response in '${cacheName}'.`);
            }
            else {
                workbox_core_private_logger_js__rspack_import_5.logger.debug(`No cached response found in '${cacheName}'.`);
            }
        }
        for (const callback of this.iterateCallbacks('cachedResponseWillBeUsed')) {
            cachedResponse =
                (await callback({
                    cacheName,
                    matchOptions,
                    cachedResponse,
                    request: effectiveRequest,
                    event: this.event,
                })) || undefined;
        }
        return cachedResponse;
    }
    /**
     * Puts a request/response pair in the cache (and invokes any applicable
     * plugin callback methods) using the `cacheName` and `plugins` defined on
     * the strategy object.
     *
     * The following plugin lifecycle methods are invoked when using this method:
     * - cacheKeyWillBeUsed()
     * - cacheWillUpdate()
     * - cacheDidUpdate()
     *
     * @param {Request|string} key The request or URL to use as the cache key.
     * @param {Response} response The response to cache.
     * @return {Promise<boolean>} `false` if a cacheWillUpdate caused the response
     * not be cached, and `true` otherwise.
     */
    async cachePut(key, response) {
        const request = toRequest(key);
        // Run in the next task to avoid blocking other cache reads.
        // https://github.com/w3c/ServiceWorker/issues/1397
        await (0,workbox_core_private_timeout_js__rspack_import_6.timeout)(0);
        const effectiveRequest = await this.getCacheKey(request, 'write');
        if (true) {
            if (effectiveRequest.method && effectiveRequest.method !== 'GET') {
                throw new workbox_core_private_WorkboxError_js__rspack_import_7.WorkboxError('attempt-to-cache-non-get-request', {
                    url: (0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(effectiveRequest.url),
                    method: effectiveRequest.method,
                });
            }
            // See https://github.com/GoogleChrome/workbox/issues/2818
            const vary = response.headers.get('Vary');
            if (vary) {
                workbox_core_private_logger_js__rspack_import_5.logger.debug(`The response for ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(effectiveRequest.url)} ` +
                    `has a 'Vary: ${vary}' header. ` +
                    `Consider setting the {ignoreVary: true} option on your strategy ` +
                    `to ensure cache matching and deletion works as expected.`);
            }
        }
        if (!response) {
            if (true) {
                workbox_core_private_logger_js__rspack_import_5.logger.error(`Cannot cache non-existent response for ` +
                    `'${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(effectiveRequest.url)}'.`);
            }
            throw new workbox_core_private_WorkboxError_js__rspack_import_7.WorkboxError('cache-put-with-no-response', {
                url: (0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(effectiveRequest.url),
            });
        }
        const responseToCache = await this._ensureResponseSafeToCache(response);
        if (!responseToCache) {
            if (true) {
                workbox_core_private_logger_js__rspack_import_5.logger.debug(`Response '${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(effectiveRequest.url)}' ` +
                    `will not be cached.`, responseToCache);
            }
            return false;
        }
        const { cacheName, matchOptions } = this._strategy;
        const cache = await self.caches.open(cacheName);
        const hasCacheUpdateCallback = this.hasCallback('cacheDidUpdate');
        const oldResponse = hasCacheUpdateCallback
            ? await (0,workbox_core_private_cacheMatchIgnoreParams_js__rspack_import_1.cacheMatchIgnoreParams)(
            // TODO(philipwalton): the `__WB_REVISION__` param is a precaching
            // feature. Consider into ways to only add this behavior if using
            // precaching.
            cache, effectiveRequest.clone(), ['__WB_REVISION__'], matchOptions)
            : null;
        if (true) {
            workbox_core_private_logger_js__rspack_import_5.logger.debug(`Updating the '${cacheName}' cache with a new Response ` +
                `for ${(0,workbox_core_private_getFriendlyURL_js__rspack_import_4.getFriendlyURL)(effectiveRequest.url)}.`);
        }
        try {
            await cache.put(effectiveRequest, hasCacheUpdateCallback ? responseToCache.clone() : responseToCache);
        }
        catch (error) {
            if (error instanceof Error) {
                // See https://developer.mozilla.org/en-US/docs/Web/API/DOMException#exception-QuotaExceededError
                if (error.name === 'QuotaExceededError') {
                    await (0,workbox_core_private_executeQuotaErrorCallbacks_js__rspack_import_3.executeQuotaErrorCallbacks)();
                }
                throw error;
            }
        }
        for (const callback of this.iterateCallbacks('cacheDidUpdate')) {
            await callback({
                cacheName,
                oldResponse,
                newResponse: responseToCache.clone(),
                request: effectiveRequest,
                event: this.event,
            });
        }
        return true;
    }
    /**
     * Checks the list of plugins for the `cacheKeyWillBeUsed` callback, and
     * executes any of those callbacks found in sequence. The final `Request`
     * object returned by the last plugin is treated as the cache key for cache
     * reads and/or writes. If no `cacheKeyWillBeUsed` plugin callbacks have
     * been registered, the passed request is returned unmodified
     *
     * @param {Request} request
     * @param {string} mode
     * @return {Promise<Request>}
     */
    async getCacheKey(request, mode) {
        const key = `${request.url} | ${mode}`;
        if (!this._cacheKeys[key]) {
            let effectiveRequest = request;
            for (const callback of this.iterateCallbacks('cacheKeyWillBeUsed')) {
                effectiveRequest = toRequest(await callback({
                    mode,
                    request: effectiveRequest,
                    event: this.event,
                    // params has a type any can't change right now.
                    params: this.params, // eslint-disable-line
                }));
            }
            this._cacheKeys[key] = effectiveRequest;
        }
        return this._cacheKeys[key];
    }
    /**
     * Returns true if the strategy has at least one plugin with the given
     * callback.
     *
     * @param {string} name The name of the callback to check for.
     * @return {boolean}
     */
    hasCallback(name) {
        for (const plugin of this._strategy.plugins) {
            if (name in plugin) {
                return true;
            }
        }
        return false;
    }
    /**
     * Runs all plugin callbacks matching the given name, in order, passing the
     * given param object (merged ith the current plugin state) as the only
     * argument.
     *
     * Note: since this method runs all plugins, it's not suitable for cases
     * where the return value of a callback needs to be applied prior to calling
     * the next callback. See
     * {@link workbox-strategies.StrategyHandler#iterateCallbacks}
     * below for how to handle that case.
     *
     * @param {string} name The name of the callback to run within each plugin.
     * @param {Object} param The object to pass as the first (and only) param
     *     when executing each callback. This object will be merged with the
     *     current plugin state prior to callback execution.
     */
    async runCallbacks(name, param) {
        for (const callback of this.iterateCallbacks(name)) {
            // TODO(philipwalton): not sure why `any` is needed. It seems like
            // this should work with `as WorkboxPluginCallbackParam[C]`.
            await callback(param);
        }
    }
    /**
     * Accepts a callback and returns an iterable of matching plugin callbacks,
     * where each callback is wrapped with the current handler state (i.e. when
     * you call each callback, whatever object parameter you pass it will
     * be merged with the plugin's current state).
     *
     * @param {string} name The name fo the callback to run
     * @return {Array<Function>}
     */
    *iterateCallbacks(name) {
        for (const plugin of this._strategy.plugins) {
            if (typeof plugin[name] === 'function') {
                const state = this._pluginStateMap.get(plugin);
                const statefulCallback = (param) => {
                    const statefulParam = Object.assign(Object.assign({}, param), { state });
                    // TODO(philipwalton): not sure why `any` is needed. It seems like
                    // this should work with `as WorkboxPluginCallbackParam[C]`.
                    return plugin[name](statefulParam);
                };
                yield statefulCallback;
            }
        }
    }
    /**
     * Adds a promise to the
     * [extend lifetime promises]{@link https://w3c.github.io/ServiceWorker/#extendableevent-extend-lifetime-promises}
     * of the event associated with the request being handled (usually a
     * `FetchEvent`).
     *
     * Note: you can await
     * {@link workbox-strategies.StrategyHandler~doneWaiting}
     * to know when all added promises have settled.
     *
     * @param {Promise} promise A promise to add to the extend lifetime promises
     *     of the event that triggered the request.
     */
    waitUntil(promise) {
        this._extendLifetimePromises.push(promise);
        return promise;
    }
    /**
     * Returns a promise that resolves once all promises passed to
     * {@link workbox-strategies.StrategyHandler~waitUntil}
     * have settled.
     *
     * Note: any work done after `doneWaiting()` settles should be manually
     * passed to an event's `waitUntil()` method (not this handler's
     * `waitUntil()` method), otherwise the service worker thread may be killed
     * prior to your work completing.
     */
    async doneWaiting() {
        while (this._extendLifetimePromises.length) {
            const promises = this._extendLifetimePromises.splice(0);
            const result = await Promise.allSettled(promises);
            const firstRejection = result.find((i) => i.status === 'rejected');
            if (firstRejection) {
                throw firstRejection.reason;
            }
        }
    }
    /**
     * Stops running the strategy and immediately resolves any pending
     * `waitUntil()` promises.
     */
    destroy() {
        this._handlerDeferred.resolve(null);
    }
    /**
     * This method will call cacheWillUpdate on the available plugins (or use
     * status === 200) to determine if the Response is safe and valid to cache.
     *
     * @param {Request} options.request
     * @param {Response} options.response
     * @return {Promise<Response|undefined>}
     *
     * @private
     */
    async _ensureResponseSafeToCache(response) {
        let responseToCache = response;
        let pluginsUsed = false;
        for (const callback of this.iterateCallbacks('cacheWillUpdate')) {
            responseToCache =
                (await callback({
                    request: this.request,
                    response: responseToCache,
                    event: this.event,
                })) || undefined;
            pluginsUsed = true;
            if (!responseToCache) {
                break;
            }
        }
        if (!pluginsUsed) {
            if (responseToCache && responseToCache.status !== 200) {
                responseToCache = undefined;
            }
            if (true) {
                if (responseToCache) {
                    if (responseToCache.status !== 200) {
                        if (responseToCache.status === 0) {
                            workbox_core_private_logger_js__rspack_import_5.logger.warn(`The response for '${this.request.url}' ` +
                                `is an opaque response. The caching strategy that you're ` +
                                `using will not cache opaque responses by default.`);
                        }
                        else {
                            workbox_core_private_logger_js__rspack_import_5.logger.debug(`The response for '${this.request.url}' ` +
                                `returned a status code of '${response.status}' and won't ` +
                                `be cached as a result.`);
                        }
                    }
                }
            }
        }
        return responseToCache;
    }
}



},
"./node_modules/workbox-strategies/_version.js"() {

// @ts-ignore
try {
    self['workbox:strategies:7.4.0'] && _();
}
catch (e) { }


},
"./node_modules/workbox-precaching/index.mjs"(__unused_rspack___webpack_module__, __webpack_exports__, __webpack_require__) {
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
  PrecacheController: () => (/* reexport safe */ _index_js__rspack_import_0.PrecacheController),
  PrecacheFallbackPlugin: () => (/* reexport safe */ _index_js__rspack_import_0.PrecacheFallbackPlugin),
  PrecacheRoute: () => (/* reexport safe */ _index_js__rspack_import_0.PrecacheRoute),
  PrecacheStrategy: () => (/* reexport safe */ _index_js__rspack_import_0.PrecacheStrategy),
  addPlugins: () => (/* reexport safe */ _index_js__rspack_import_0.addPlugins),
  addRoute: () => (/* reexport safe */ _index_js__rspack_import_0.addRoute),
  cleanupOutdatedCaches: () => (/* reexport safe */ _index_js__rspack_import_0.cleanupOutdatedCaches),
  createHandlerBoundToURL: () => (/* reexport safe */ _index_js__rspack_import_0.createHandlerBoundToURL),
  getCacheKeyForURL: () => (/* reexport safe */ _index_js__rspack_import_0.getCacheKeyForURL),
  matchPrecache: () => (/* reexport safe */ _index_js__rspack_import_0.matchPrecache),
  precache: () => (/* reexport safe */ _index_js__rspack_import_0.precache),
  precacheAndRoute: () => (/* reexport safe */ _index_js__rspack_import_0.precacheAndRoute)
});
/* import */ var _index_js__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/index.js");


},

});
// The module cache
var __webpack_module_cache__ = {};

// The require function
function __webpack_require__(moduleId) {

// Check if module is in cache
var cachedModule = __webpack_module_cache__[moduleId];
if (cachedModule !== undefined) {
return cachedModule.exports;
}
// Create a new module (and put it into the cache)
var module = (__webpack_module_cache__[moduleId] = {
exports: {}
});
// Execute the module function
__webpack_modules__[moduleId](module, module.exports, __webpack_require__);

// Return the exports of the module
return module.exports;

}

// webpack/runtime/compat_get_default_export
(() => {
// getDefaultExport function for compatibility with non-ESM modules
__webpack_require__.n = (module) => {
	var getter = module && module.__esModule ?
		() => (module['default']) :
		() => (module);
	__webpack_require__.d(getter, { a: getter });
	return getter;
};

})();
// webpack/runtime/define_property_getters
(() => {
__webpack_require__.d = (exports, definition) => {
	for(var key in definition) {
        if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
            Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
        }
    }
};
})();
// webpack/runtime/has_own_property
(() => {
__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
})();
// webpack/runtime/make_namespace_object
(() => {
// define __esModule on exports
__webpack_require__.r = (exports) => {
	if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
	}
	Object.defineProperty(exports, '__esModule', { value: true });
};
})();
// webpack/runtime/rspack_version
(() => {
__webpack_require__.rv = () => ("1.7.12")
})();
// webpack/runtime/rspack_unique_id
(() => {
__webpack_require__.ruid = "bundler=rspack@1.7.12";
})();
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* import */ var workbox_precaching__rspack_import_0 = __webpack_require__("./node_modules/workbox-precaching/index.mjs");
/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
/* eslint-disable no-restricted-globals */

function parseSwParams() {
    const params = JSON.parse(new URLSearchParams(self.location.search).get('params'));
    if (params.debug) {
        console.log('[Docusaurus-PWA][SW]: Service Worker params:', params);
    }
    return params;
}
// Doc advises against dynamic imports in SW
// https://developers.google.com/web/tools/workbox/guides/using-bundlers#code_splitting_and_dynamic_imports
// https://x.com/sebastienlorber/status/1280155204575518720
// but looks it's working fine as it's inlined by webpack, need to double check
async function runSWCustomCode(params) {
    if (false) {}
}
/**
 * Gets different possible variations for a request URL. Similar to
 * https://git.io/JvixK
 */
function getPossibleURLs(url) {
    const urlObject = new URL(url, self.location.href);
    if (urlObject.origin !== self.location.origin) {
        return [];
    }
    // Ignore search params and hash
    urlObject.search = '';
    urlObject.hash = '';
    return [
        // /blog.html
        urlObject.href,
        // /blog/ => /blog/index.html
        // /blog => /blog/index.html
        `${urlObject.href}${urlObject.pathname.endsWith('/') ? '' : '/'}index.html`,
    ];
}
(async () => {
    const params = parseSwParams();
    // eslint-disable-next-line no-underscore-dangle
    const precacheManifest = [{"revision":"15afe31fe98f90b60755d20d68a09641","url":"search-index.json"},{"revision":"aa150af27caa0ddb8fc05d82d63d6625","url":"manifest.json"},{"revision":"1ec5bbd87b15a839b93c1e4b79ae66a9","url":"index.html"},{"revision":"b242a6f30f21b1e5f0563839bddc4d18","url":"404.html"},{"revision":"bf5f212afcbc10272ead8fdac49cdac2","url":"search/index.html"},{"revision":"62fb2412c9902e67c8fb169493b26eb3","url":"plugins/tags_and_titles/index.html"},{"revision":"b4ef4a3f7b32d547bc42429e216c242f","url":"plugins/server_jobs/index.html"},{"revision":"1b27b7c8c0151d8ccec79deb3f29b140","url":"plugins/quests/index.html"},{"revision":"cf89050854ba5fc64348f10c035cbb23","url":"plugins/pyrofishing/index.html"},{"revision":"bd3090f42613e4e7f950369ab9a966d0","url":"plugins/mypet/index.html"},{"revision":"0a080aeb8e36edf4049555abcb0e8d28","url":"plugins/mofood/index.html"},{"revision":"63cb7ebf841d7eca1951c2a05370ac83","url":"plugins/mofood/town/index.html"},{"revision":"d454c6d4475273a2d3ce80db81c1da86","url":"plugins/mofood/settings/index.html"},{"revision":"72bf618366724e9fe389c8554ef05103","url":"plugins/mofood/seasons_and_events/index.html"},{"revision":"d100152a4bedaa13a9802bac8dfd2467","url":"plugins/mofood/seasons/index.html"},{"revision":"af00d5ecaeca03fc486494bb4b461f7b","url":"plugins/mofood/season_tracker/index.html"},{"revision":"68eb9d19681ccc671a84a0bfd5174136","url":"plugins/mofood/ranching/index.html"},{"revision":"1c0cbb2a18bc5b2c68a07d7981adc85a","url":"plugins/mofood/quests/index.html"},{"revision":"30e31be2128a161fd0098ea5017b1840","url":"plugins/mofood/noms/index.html"},{"revision":"acb859aaf636250e2dc85056a9630a0b","url":"plugins/mofood/multiblock/index.html"},{"revision":"e06ee30edf572f6b781209294d6f035a","url":"plugins/mofood/milestone/index.html"},{"revision":"ace9abe8e0403ad34dce8014feba811f","url":"plugins/mofood/mastery/index.html"},{"revision":"75caa3115fed0630057490702d23cae8","url":"plugins/mofood/magical_farming/index.html"},{"revision":"5f0750f1bcea943a1d68c97f30b4f7db","url":"plugins/mofood/magical_farming/magical_fruits/index.html"},{"revision":"d23046ef52f647863b37a48b08e864f8","url":"plugins/mofood/magical_farming/growth_chamber/index.html"},{"revision":"108df355657ebb8024643b299c826cd3","url":"plugins/mofood/leaderboard/index.html"},{"revision":"d2c6e94865a8753c1ed892ae79053ed0","url":"plugins/mofood/ingredients/index.html"},{"revision":"2f5f344f587661db259b5f3dff471aab","url":"plugins/mofood/ingredients/vegetables/index.html"},{"revision":"8f8f915bf33d826a11f46dd36aad76e7","url":"plugins/mofood/ingredients/spices/index.html"},{"revision":"c85c6fc35c62f4f8f212eb6c2bf23370","url":"plugins/mofood/ingredients/special_ingredients/index.html"},{"revision":"aeae47eb1f9f7dabeaa832f0cc1656a3","url":"plugins/mofood/ingredients/sauces/index.html"},{"revision":"2db5f55d07a380cee01f4a2cad6b6f09","url":"plugins/mofood/ingredients/nuts/index.html"},{"revision":"84f86a723d80f03a718b50b83b154410","url":"plugins/mofood/ingredients/mushroom/index.html"},{"revision":"a39f05694c1ab9b8887b0d48231c285d","url":"plugins/mofood/ingredients/meat/index.html"},{"revision":"3c920603746aa2d0b1fd9835b179ac16","url":"plugins/mofood/ingredients/herb/index.html"},{"revision":"cbd811064a64a25711c18542a6ba27f7","url":"plugins/mofood/ingredients/grains/index.html"},{"revision":"ef03f1bbbd9f0bd46de4914680bbe12d","url":"plugins/mofood/ingredients/fruits/index.html"},{"revision":"a5dd6d62b0c7a1f2daeaf7c0c4dd73ad","url":"plugins/mofood/ingredients/fish/index.html"},{"revision":"875586ded37f9d9b603413d7c65e181f","url":"plugins/mofood/ingredients/dairy/index.html"},{"revision":"74dc7101bbda8cfe56f6bee609f5ac56","url":"plugins/mofood/ingredients/brewing_ingredients/index.html"},{"revision":"29e7ec71038eac0a96ee67248832bcd3","url":"plugins/mofood/ingredients/berries/index.html"},{"revision":"a04cefc6b18eff92e4fed97aa31b952c","url":"plugins/mofood/ingredients/basic_ingredients/index.html"},{"revision":"f4a8e1893dd906d723c5af6ff8c831e7","url":"plugins/mofood/getting-started/index.html"},{"revision":"7cb7c181aadc0e1911a847b4cfe77d9f","url":"plugins/mofood/gardening/index.html"},{"revision":"8c3076e8a11daee052d7dda834d47ac7","url":"plugins/mofood/gardening/crops/index.html"},{"revision":"f03848dda7c4a6bfd097e153ff0a7599","url":"plugins/mofood/forestry/index.html"},{"revision":"7be36eb6babfdd2fae41787bf58003af","url":"plugins/mofood/forestry/bonsai/index.html"},{"revision":"6b9df8055ed82c05d87f367047f21ac3","url":"plugins/mofood/fishing/index.html"},{"revision":"a317be35cdb45301753d2aa9df8dcdbc","url":"plugins/mofood/farming_tool/index.html"},{"revision":"1d1cfb306b5889e24c8ad08fa7d78239","url":"plugins/mofood/farming_tool/upgrades/index.html"},{"revision":"c22149a226e62f5a9e6eb93cca7c3994","url":"plugins/mofood/farming_tool/stamps/index.html"},{"revision":"9ed31b15ab4b9b080d24d3e64d529ac7","url":"plugins/mofood/farming_tool/skins/index.html"},{"revision":"b52d53afe5c8950480c350ccc51dd359","url":"plugins/mofood/farming_tool/modifiers/index.html"},{"revision":"5cd32846e287cdbc7dad56b3d80b031e","url":"plugins/mofood/farming_tool/enchantments/index.html"},{"revision":"e4d3e45d7c085976e1cb4a2238ec2a9d","url":"plugins/mofood/events/index.html"},{"revision":"a04729adb9348f1ac70123d76d3512e7","url":"plugins/mofood/deliveries/index.html"},{"revision":"b2f9403dd9a28333b27de51ad65433ab","url":"plugins/mofood/cooking/index.html"},{"revision":"930fdcc32e6068fc6b0d1a26a31dc093","url":"plugins/mofood/cooking/tea_pot/index.html"},{"revision":"24f4e8e2c863324a0252e0381f89c53c","url":"plugins/mofood/cooking/sushi_bar/index.html"},{"revision":"c719cb63b2265d955d141213e8011f62","url":"plugins/mofood/cooking/standard_kitchen/index.html"},{"revision":"360e37b910f75ec78351cd08285f3973","url":"plugins/mofood/cooking/soup_kitchen/index.html"},{"revision":"603a2e37c3baa7d9146b3f00557eb615","url":"plugins/mofood/cooking/snackbar/index.html"},{"revision":"a8c1eb760905c04b078cd8d77014c012","url":"plugins/mofood/cooking/salad_bar/index.html"},{"revision":"771c653ab7553e5fecef7fa4496dcb77","url":"plugins/mofood/cooking/pizza_oven/index.html"},{"revision":"d3e1e5e55f506925106078eee66eb3a4","url":"plugins/mofood/cooking/jam_station/index.html"},{"revision":"db87d3ceabfd98b94a484f949c99c7e5","url":"plugins/mofood/cooking/ice_cream_maker/index.html"},{"revision":"f6cf132cc7222f1f04182da902f24b1f","url":"plugins/mofood/cooking/condiments_kitchen/index.html"},{"revision":"80b0971a9a5ee5fef10290d97ee38d3e","url":"plugins/mofood/cooking/coffee_station/index.html"},{"revision":"d49b442e8a1d1002d42924dbe5552120","url":"plugins/mofood/cooking/candy_machine/index.html"},{"revision":"ba06b26ebbeac552589c1a339348994a","url":"plugins/mofood/cooking/bakery/index.html"},{"revision":"fec003bc682119496d122713bfc8ec20","url":"plugins/mofood/brewing/index.html"},{"revision":"28f9c5c81a3f22d10b09e3ad0a2f011a","url":"plugins/mofood/brewing/drinks/index.html"},{"revision":"d3c8914b86d96b322eb114331e9fcfb4","url":"plugins/mofood/booster/index.html"},{"revision":"5b5fe6981d0f41c5368d5d030ff33c0e","url":"plugins/chest_shops/index.html"},{"revision":"c119b4f7fdbde8fab99a70dba687d864","url":"plugins/cavernitems/index.html"},{"revision":"27ac4b9c433db0074fcf9621b168f41c","url":"plugins/auction_house/index.html"},{"revision":"0ec8f56865b6c77b4357da3893f50d87","url":"plugins/artmap/index.html"},{"revision":"f266167acfa7ca8c72591d8cbc7168c3","url":"navigating/index.html"},{"revision":"abcf6ad010d403a48061e74c1e4630dd","url":"markdown-page/index.html"},{"revision":"0f9e1ae2b3f0198e2ee94e3b77aa5770","url":"commands/Basic-Commands/index.html"},{"revision":"684f5c85ee60214d885275b9d041b8f6","url":"category/plugins/index.html"},{"revision":"0a54e144078e1b7c7851a19c6bb2c076","url":"category/commands/index.html"},{"revision":"3dad59e5edb95915161498d57248047a","url":"blog/index.html"},{"revision":"387338754eb4e5273a58c16ca2dcf9a3","url":"assets/js/runtime~main.17532074.js"},{"revision":"5cf48d406df2141ea5856e72bfbbbd7d","url":"assets/js/main.073986b1.js"},{"revision":"1be2c842a228396d0c34c7f9d0edc640","url":"assets/js/fc9e1dd9.c3bd4c9e.js"},{"revision":"54c2bc4622647741dd3a094192e9e3d3","url":"assets/js/f1f023b3.467602db.js"},{"revision":"f775f2464c07922ed6405fe09b252d78","url":"assets/js/e887f8aa.60cdc69e.js"},{"revision":"cb0e38729005d26322778277f41fec75","url":"assets/js/e8465597.d4378816.js"},{"revision":"e55f549f0863aef015111ac20a39859c","url":"assets/js/e8223f54.f4be8b43.js"},{"revision":"4ee4a5cb0b24f1b42dea09041fef6ade","url":"assets/js/e6623a15.a9fabc32.js"},{"revision":"ec72e23a457f0eca4c491b705bc5c0e4","url":"assets/js/e4f69a31.88c6e472.js"},{"revision":"d9257c5394e8797f6384b4e899615c25","url":"assets/js/e313c9f0.321b0193.js"},{"revision":"9e7d748377e7b4a2351eaa5e6b2c886b","url":"assets/js/e2da66ad.f9c04fce.js"},{"revision":"4a9cf4da89c710dbe03ed9ad3699edba","url":"assets/js/ded31513.5eebbab6.js"},{"revision":"b2f9b5b247126dd86c202d94b889391e","url":"assets/js/d25141b2.c666a784.js"},{"revision":"bca6f95cd37bd4401023407da482d7c1","url":"assets/js/common.d8fffa07.js"},{"revision":"4ef65208ff5ec910bec3206e42ab1c72","url":"assets/js/cd0627bf.dd45e0d2.js"},{"revision":"06f88e0014d517b2178bf038cec798d3","url":"assets/js/cb579a92.2d4dc3b9.js"},{"revision":"eb8718f34364033905686b87bc5f0d2c","url":"assets/js/c15d9823.00783309.js"},{"revision":"9b515ac6a84b376bca4149002ed708ab","url":"assets/js/bef82fff.f1738c44.js"},{"revision":"3bab9cebf6f225bc25923f0b3ffa0021","url":"assets/js/bbe71677.9fd31ae2.js"},{"revision":"da021b4e158e22703356546514f80b0b","url":"assets/js/b3f58ba0.5d287f93.js"},{"revision":"277627dfda6ad74702cbf41dde29ab15","url":"assets/js/b260a133.257006b4.js"},{"revision":"70bc8459933314c42c7d4e8203d4e7cb","url":"assets/js/af0ec7bb.82a1160e.js"},{"revision":"f73cec4023f1c142a9e122bdb5a2bbec","url":"assets/js/ae04b469.6a1a150f.js"},{"revision":"a0eb8bcc61b2759a1f110a14dbf5d84c","url":"assets/js/aba21aa0.f0a240ec.js"},{"revision":"e485ef6e77e423853fc7347c8d1f81c6","url":"assets/js/a94703ab.4bddf32e.js"},{"revision":"3220a48b14a9f4ecedf6e5b87c9976e1","url":"assets/js/a7bd4aaa.abc6124b.js"},{"revision":"0765bbce6624f434b7327df67944641d","url":"assets/js/a7456010.c39f4f30.js"},{"revision":"52072bc17f12f082a25bbaa3c5188117","url":"assets/js/a6aa9e1f.bf8e0dcc.js"},{"revision":"2521d604d53f1bb1a0125a297509bc48","url":"assets/js/a3f93679.d94a0523.js"},{"revision":"9097f42d0f8869150c0a083404a22b2b","url":"assets/js/a2eaef66.20466d10.js"},{"revision":"0f8efeecac83129db91a75bd0cd3fbc4","url":"assets/js/a2737246.bc341178.js"},{"revision":"d0fc63a5f198a99a7f7401380623d4fa","url":"assets/js/a1bc98da.6b2720ea.js"},{"revision":"1736664c572890024a1abb84bbff36b6","url":"assets/js/a123fd25.4ef53cb7.js"},{"revision":"ddcb5f3b40c5eec2954627e7fe647460","url":"assets/js/9ff7be46.4f1e8314.js"},{"revision":"e24afcde144063d3be9adf7fe2b15999","url":"assets/js/9f9aec48.b61d27bd.js"},{"revision":"c61ff32fb1ca57b977c138ab5817b852","url":"assets/js/9d583ba2.93388c8a.js"},{"revision":"3ffedd1699575a7f6852e0ccf79b8364","url":"assets/js/9c2192c1.a1572f25.js"},{"revision":"0f4861d96eb9edf91f1853fbac2ed205","url":"assets/js/9abf5f70.90fc0102.js"},{"revision":"3cc17627260b24765b444c27133fbc3f","url":"assets/js/9546feda.1a99dc74.js"},{"revision":"7ff68b2bea77b47de74a072bd4296563","url":"assets/js/9384.c0c5c856.js"},{"revision":"df34bda0c843b8e590882d5e66f27956","url":"assets/js/9275.933b68f0.js"},{"revision":"d026fd50d05ae5375f52aeea4c00ba76","url":"assets/js/92.8b6fcdbb.js"},{"revision":"3d159a5875f6bcbd7fa5466d3028aeb6","url":"assets/js/8fb79396.bd6b8303.js"},{"revision":"b3458fe11f2fb4c38f21bd2916c8ecbe","url":"assets/js/863d0dec.82cc0394.js"},{"revision":"4fb9541c81a84c167428a58897150859","url":"assets/js/85564408.24be4e62.js"},{"revision":"2e59c0edf59b717a92a73c1f03747078","url":"assets/js/8447.6356c42f.js"},{"revision":"fc39f66d58284a6539f449b79ab8dfc9","url":"assets/js/814f3328.3e4e5a52.js"},{"revision":"3b8fdf978e1a6a627df6eca8dfda56d1","url":"assets/js/7cbe5918.7231b14c.js"},{"revision":"6b702219acb3f518b8a320c296c0352c","url":"assets/js/79319b93.b1c38c7a.js"},{"revision":"fa07dd624b6787918d19970cfd78d9df","url":"assets/js/7583eaf2.20401259.js"},{"revision":"2c0f913ff0e13c15292f2ccaf0bcc533","url":"assets/js/74b44d8f.2161d1df.js"},{"revision":"b8589432fd2f3716172de61c9e97d5fc","url":"assets/js/740addc8.c5dd8b47.js"},{"revision":"c1ac4cb4ed8954dbfac05812882c7a17","url":"assets/js/73e15563.868ca408.js"},{"revision":"7edcda69e1e35ec9afd2e58dc2a30888","url":"assets/js/6f67b85b.d289b108.js"},{"revision":"94193670148e9a494fa0d31ae1bbbf39","url":"assets/js/6d577d18.6649cec5.js"},{"revision":"b08d4e7b5f8384dc4c9daf9fdca9ddb8","url":"assets/js/6be882f8.957fbac3.js"},{"revision":"1fcd19141a2a36ffc12642a3fe337aba","url":"assets/js/676ae3f3.f826497a.js"},{"revision":"1570fac9890ba53a816b835dc13ab4c0","url":"assets/js/5f6f45b9.5a7006c8.js"},{"revision":"573d33bbf7a144a5d41f5bf4f53fa147","url":"assets/js/5e95c892.20eb6d5c.js"},{"revision":"e23b71a12d1bbf8273637cda473a6fb2","url":"assets/js/5d658db5.ae81c90b.js"},{"revision":"d103e7dd19a89f2fe8dd973637ceb542","url":"assets/js/5b954c8a.1c2dfa29.js"},{"revision":"3667ed7352831395cda7b07a61e9341b","url":"assets/js/5a82bcc0.ee4e5ad4.js"},{"revision":"867f8d09006238e092194e1944b4366f","url":"assets/js/534fff58.89aaebc7.js"},{"revision":"080bba8261e4cdbb82343c161a2873ac","url":"assets/js/5314.0412d6ef.js"},{"revision":"40480deda65078a49cdcfcb61a2bc2d1","url":"assets/js/5263.899979c5.js"},{"revision":"4c9c7b7b0a8f44c42d3a7f89f93cd92d","url":"assets/js/510e1041.4107c76d.js"},{"revision":"e6aa1f3af9b011d0313ebb98a914bd9c","url":"assets/js/50a8e35d.89e60011.js"},{"revision":"d5680b046f4c4fdb1bc64b4966469402","url":"assets/js/5062.37edd55e.js"},{"revision":"02e2c17dc67c7f9605a66ba8ae272292","url":"assets/js/4ffa8df3.18091707.js"},{"revision":"864459aa65f593502a3349013d0d06ff","url":"assets/js/4f770f17.a8fca630.js"},{"revision":"6493669db4e004090d0dcd5db391112b","url":"assets/js/4c06bdb1.a42215c5.js"},{"revision":"77ddca24e2ef9ec132901ff6b2f46a38","url":"assets/js/4875e39e.2ee5fba1.js"},{"revision":"1e227f82853f899f3544bc51cb6ab17f","url":"assets/js/486718a7.afbd0889.js"},{"revision":"fc2ae8aed7c1b2328e8ba84df28d4581","url":"assets/js/46a3b2a6.75ef0907.js"},{"revision":"20589571f2e5d80bef561e25fe9e284e","url":"assets/js/4683a62a.c817cf61.js"},{"revision":"2d5e5b9c92de2e369c2fd0c6dea8725b","url":"assets/js/4367.fb4126e7.js"},{"revision":"d765f2613c361ee961c388b7fc826e69","url":"assets/js/432f5e94.25fadcd3.js"},{"revision":"4be718931238cc7ac13b72c8f9745d02","url":"assets/js/3f9d30af.8d1d28dd.js"},{"revision":"f3c9c38bd3e9409de261d6eb732a7e65","url":"assets/js/3f55ac9a.9f4c4a0c.js"},{"revision":"3b7a69e94206fb71c8f9292272849623","url":"assets/js/3e1def52.b35653db.js"},{"revision":"3ddeb28e06d50078db66bec7cada01c2","url":"assets/js/393be207.a0d560c7.js"},{"revision":"0908581ca7e70045e8a9ee4f385ee431","url":"assets/js/36994c47.d063d238.js"},{"revision":"3106aeca19d3b600829d3ee90373dda3","url":"assets/js/3693.bee764fa.js"},{"revision":"57ee0607ceb8b18b45a7c7080a3a9d0a","url":"assets/js/33af2366.c070cb1b.js"},{"revision":"2fb2e8080c51e268d518f6ad4a9751bd","url":"assets/js/3343f1e0.681e04e8.js"},{"revision":"c52830a0286afe153cdd820caf902ccb","url":"assets/js/3298.e19ea5fc.js"},{"revision":"5264fe533dcbad696f2b3c955e7fbda9","url":"assets/js/320.7948257c.js"},{"revision":"03a5e7632175dda7a003c1d79bcb2b21","url":"assets/js/31e62e4f.de33acef.js"},{"revision":"0cdd6125fc879ff3a6427c21d391180e","url":"assets/js/319dd6fa.6a3318c0.js"},{"revision":"a027ffb806b8b12ea90593d7540eb827","url":"assets/js/2f9230f5.b547614a.js"},{"revision":"20db80d17c7ac751d91dac92e8b2375e","url":"assets/js/2cea02e2.0178f20d.js"},{"revision":"5433cb4f4cff14922ea6b94230260432","url":"assets/js/276ea78f.4cb6d7e4.js"},{"revision":"6745108027329115a761346e8a67fd48","url":"assets/js/268f6910.c4bb0a2e.js"},{"revision":"9d0d4278ddeec6b73b0cca374aa86ceb","url":"assets/js/22dd74f7.bb99ab99.js"},{"revision":"f5eeba0ed981a4d33b00ddb13e8523aa","url":"assets/js/1f391b9e.14e65593.js"},{"revision":"588d21ad1654ec88bdb14d45d62dc1e9","url":"assets/js/1f1716b2.656cda75.js"},{"revision":"c27bc10bf5655e20a56653ce10faaac6","url":"assets/js/1a4e3797.1b482fdd.js"},{"revision":"9b91adece0e7531e5124a45cff99ad5b","url":"assets/js/1852.267bbbcc.js"},{"revision":"08ca8b092db35d055966cabad20b854b","url":"assets/js/18291eb6.5e1a34f9.js"},{"revision":"1bc2978f83dccae7eda01ca99be616a8","url":"assets/js/1808eea6.f9b44da0.js"},{"revision":"0facdcfc834bdf037667182891d6f226","url":"assets/js/17896441.fa284088.js"},{"revision":"e962534d133082b55975ec48c8d29fcd","url":"assets/js/14eb3368.f095e3b8.js"},{"revision":"3c645918e72d4f6d691102157b2e4870","url":"assets/js/1498.76ba5863.js"},{"revision":"3cdda3c6b24fe01a3ff475a37bc4a05f","url":"assets/js/138e0e15.265efea3.js"},{"revision":"dcacabd12362a26716c59e365e35a7e2","url":"assets/js/12cf84cf.0c04aaae.js"},{"revision":"34ed96f72f013f731ee3ccc4aab2b2eb","url":"assets/js/118f2e49.3e138b4e.js"},{"revision":"2f7bca08ae67a8a6e08a362a013a2033","url":"assets/js/0e384e19.b49d50e6.js"},{"revision":"e76ec1deab3b67bdf6fef0d82aa81bb8","url":"assets/js/0b307750.54e74b8c.js"},{"revision":"d36c165a670cd4a79895875840505565","url":"assets/js/0b278233.2e5a1b63.js"},{"revision":"b4ae224e4f4760350f73d0d39a45f234","url":"assets/js/082d919d.edcc9a9b.js"},{"revision":"4c1dee4c48a35c703f9f466eb599842c","url":"assets/css/styles.0234ad49.css"},{"revision":"750d20abf77f25e414cbc791de4f2452","url":"Contributing/index.html"},{"revision":"812f49a9d3b3be5e04e74f0956f656ce","url":"img/logo.png"},{"revision":"d31cb6fec096d604630948d55dc73829","url":"img/mofood/nom.png"},{"revision":"ba26ac54ec2919da380609f288050b14","url":"img/mofood/tomes/uncommon_time_skip_skill.png"},{"revision":"a0f05dd7067e047b0211f7787e9a28e6","url":"img/mofood/tomes/uncommon_noms_skill.png"},{"revision":"f78637df6aceff3586b1959578105249","url":"img/mofood/tomes/uncommon_mastery_skill.png"},{"revision":"d15301dd032d728894def688a90c4648","url":"img/mofood/tomes/uncommon_health_skill.png"},{"revision":"5d1d8d161da70ae4dd3c9ff9eb83dfe8","url":"img/mofood/tomes/uncommon_exp_skill.png"},{"revision":"b97de3b50aa7714632640b6ed6feba85","url":"img/mofood/tomes/uncommon_double_harvest.png"},{"revision":"27d73994ca7298f7d23acbbdaadf96d1","url":"img/mofood/tomes/uncommon_bountiful.png"},{"revision":"0b641d6b7f630c5681a904edcfbf8d6c","url":"img/mofood/tomes/rare_time_skip_skill.png"},{"revision":"197e59ee00a48d09a13184d15c652793","url":"img/mofood/tomes/rare_noms_skill.png"},{"revision":"45e5230b64f92190d87f6818c76a2953","url":"img/mofood/tomes/rare_mastery_skill.png"},{"revision":"1dfa588b37b133f566a9f0555a84986f","url":"img/mofood/tomes/rare_health_skill.png"},{"revision":"180893f3077301035e7da714a6dcec32","url":"img/mofood/tomes/rare_exp_skill.png"},{"revision":"8be6ad6ac7bf12b24958db8051572b31","url":"img/mofood/tomes/rare_double_harvest.png"},{"revision":"c4f588d85ea0e1b23dd31043851122e5","url":"img/mofood/tomes/rare_bountiful.png"},{"revision":"c6145a6ad16b6a3972179208308bccf2","url":"img/mofood/tomes/mythic_time_skip_skill.png"},{"revision":"7408bc680dcbd53d04864d8072e97486","url":"img/mofood/tomes/mythic_noms_skill.png"},{"revision":"94fec065708cb83eb2a19908db2d6db5","url":"img/mofood/tomes/mythic_mastery_skill.png"},{"revision":"887205e2f26eaed5b75ceea8e42919a5","url":"img/mofood/tomes/mythic_health_skill.png"},{"revision":"3df66865c451a0a1271b4eaec46b9ebe","url":"img/mofood/tomes/mythic_exp_skill.png"},{"revision":"c4c7c9108d46b40759e07d836823196d","url":"img/mofood/tomes/mythic_double_harvest.png"},{"revision":"c14b39804863d5ade0cf6682582e7775","url":"img/mofood/tomes/mythic_bountiful.png"},{"revision":"add48e27521e391e0adbf791aa4308e9","url":"img/mofood/tomes/legendary_time_skip_skill.png"},{"revision":"382d136d316dc8b81da2236cca3a15a8","url":"img/mofood/tomes/legendary_noms_skill.png"},{"revision":"ffe420322acbf6314799dcb9d62b8f8d","url":"img/mofood/tomes/legendary_mastery_skill.png"},{"revision":"08843cd4434ce2c1735639326662ec3d","url":"img/mofood/tomes/legendary_health_skill.png"},{"revision":"cf22dcedd29ee8bf67c8810251c0c028","url":"img/mofood/tomes/legendary_exp_skill.png"},{"revision":"004ce380458cc325e03a049288f90472","url":"img/mofood/tomes/legendary_double_harvest.png"},{"revision":"24b6f076400a287ea2d09b13c9e34f00","url":"img/mofood/tomes/legendary_bountiful.png"},{"revision":"49a77306c8c3b4f98bfbce66e3c76c19","url":"img/mofood/tomes/epic_time_skip_skill.png"},{"revision":"12cce7c366729cf70c1140663a148d01","url":"img/mofood/tomes/epic_noms_skill.png"},{"revision":"a893e35016b52065582cc8542df000e3","url":"img/mofood/tomes/epic_mastery_skill.png"},{"revision":"df32d24a38a8d75abc0142e41371a89e","url":"img/mofood/tomes/epic_health_skill.png"},{"revision":"6e3fdfa53211c55f1198daa4843b59e2","url":"img/mofood/tomes/epic_exp_skill.png"},{"revision":"74e1cc0fb06c24e65f4bfda843faa0b0","url":"img/mofood/tomes/epic_double_harvest.png"},{"revision":"2ce2862f745fc5302a8097bb8ba09af8","url":"img/mofood/tomes/epic_bountiful.png"},{"revision":"a787a3f708817f8a0e2bf2d85bf983ad","url":"img/mofood/tomes/divine_time_skip_skill.png"},{"revision":"0b6cec27ccf0e0388ec1f1e4c33f7935","url":"img/mofood/tomes/divine_solar_surge_skill.png"},{"revision":"21ea42c1ea0ed6a7d9c47dfee55a381a","url":"img/mofood/tomes/divine_seasonal_synergy.png"},{"revision":"aa8238b1edaeb538baa17cd29d2f53a4","url":"img/mofood/tomes/divine_quester_skill.png"},{"revision":"cdbb0ea004e28d4d02b62e62dd29cceb","url":"img/mofood/tomes/divine_noms_skill.png"},{"revision":"aac2f73f776afbb8e8ec019d360ef6cf","url":"img/mofood/tomes/divine_money_tree.png"},{"revision":"1da7b140eb6ba3dccec35e9d12c7e160","url":"img/mofood/tomes/divine_mastery_skill.png"},{"revision":"328e419fe445a7ecdc00ad1e413d2b9a","url":"img/mofood/tomes/divine_lunar_surge_skill.png"},{"revision":"9fd843b8dd3215aa798925dc4d8e2995","url":"img/mofood/tomes/divine_health_skill.png"},{"revision":"7c0a51ec959d65ed2aa86794538eb78c","url":"img/mofood/tomes/divine_exp_skill.png"},{"revision":"2c657e772fd400f11f93e8b564ad159a","url":"img/mofood/tomes/divine_double_harvest.png"},{"revision":"2bdbe442342ab75d42a25dcf0ee54919","url":"img/mofood/tomes/divine_bountiful.png"},{"revision":"d700c6be75b9e965f748cef7bd34bbe3","url":"img/mofood/tomes/common_time_skip_skill.png"},{"revision":"0925ec3d2ef03b5a3ff4937cef002bce","url":"img/mofood/tomes/common_noms_skill.png"},{"revision":"30f1da7a3c34df1d155325e0cd93fb1c","url":"img/mofood/tomes/common_mastery_skill.png"},{"revision":"3672137af1cf78cf707004c5df35b853","url":"img/mofood/tomes/common_health_skill.png"},{"revision":"f2667893084883a0624dd34c53969296","url":"img/mofood/tomes/common_exp_skill.png"},{"revision":"3969c44ddb0bba3e13d956917fa377d4","url":"img/mofood/tomes/common_double_harvest.png"},{"revision":"c45f2a0a8e9407d16e549efd798c13f7","url":"img/mofood/tomes/common_bountiful.png"},{"revision":"005f7ca0bbebf4dd3edc809e21704d05","url":"img/mofood/seeds/wasabi_seeds.png"},{"revision":"75d64332849a321ca4154cd35cd2e487","url":"img/mofood/seeds/vanilla_seeds.png"},{"revision":"deb95c82af8500be89084c0ed280823f","url":"img/mofood/seeds/tomato_seeds.png"},{"revision":"0b1735a399a774504899589ced1cd7e2","url":"img/mofood/seeds/thyme_seeds.png"},{"revision":"f7cf5d368208db48bf4d35e08b544def","url":"img/mofood/seeds/strawberry_seeds.png"},{"revision":"3615a28cd22b06993697e8e6c71ae796","url":"img/mofood/seeds/spinach_seeds.png"},{"revision":"6af6202e21ea1bbe4084c59ce9156d79","url":"img/mofood/seeds/soybean_seeds.png"},{"revision":"ffff2de19561416b38ad4bb39c8a5bd4","url":"img/mofood/seeds/scallion_seeds.png"},{"revision":"cecbe1951820ed89386e1f31dc7711c7","url":"img/mofood/seeds/rosemary_seeds.png"},{"revision":"e4fd9eed8b47271d9a7b8fa2e2d12e69","url":"img/mofood/seeds/rice_seeds.png"},{"revision":"705419a995a8cb853202bcf4af32ee43","url":"img/mofood/seeds/red_bell_pepper_seeds.png"},{"revision":"a6ad5c420012f9dd8e750a1dfce51ff2","url":"img/mofood/seeds/raspberry_seeds.png"},{"revision":"0f7dc5f14e1bebf956c8108ac92e2b2e","url":"img/mofood/seeds/pomegranate_seeds.png"},{"revision":"f7041760e193e2e5d20771f1fe1c02d3","url":"img/mofood/seeds/pineapple_seeds.png"},{"revision":"4036f3dd635260235b275aeeb0dc255d","url":"img/mofood/seeds/peppermint_seeds.png"},{"revision":"e0407ea044983ba9913c4ba6692e7e9e","url":"img/mofood/seeds/peanut_seeds.png"},{"revision":"85684b9343724314960c9d3da7f2d358","url":"img/mofood/seeds/oregano_seeds.png"},{"revision":"b55a72c18788a9c6aa27198cf4d5e442","url":"img/mofood/seeds/onion_seeds.png"},{"revision":"0ac8ad5b193eb5664cb5d51bad83072f","url":"img/mofood/seeds/mint_leaf_seeds.png"},{"revision":"3f1d29d898f1f52e5458f0d6d1291a29","url":"img/mofood/seeds/lettuce_seeds.png"},{"revision":"80b25323bc16d25c184ea9c2235430be","url":"img/mofood/seeds/hops_seeds.png"},{"revision":"fc0049d7390ddc8ae2ef16155fbd8e6d","url":"img/mofood/seeds/garlic_seeds.png"},{"revision":"4a53f5a4c82802b4c613590f16b19678","url":"img/mofood/seeds/easter_carrot_seed.png"},{"revision":"ef2942d307d7f9ec48210f1f9a1209ca","url":"img/mofood/seeds/cucumber_seeds.png"},{"revision":"e00b7eae41ac8954c1e899ca5573fd40","url":"img/mofood/seeds/cranberry_seeds.png"},{"revision":"e3b84155213e41c988d17a96724a0993","url":"img/mofood/seeds/corn_seeds.png"},{"revision":"6011b0174b4b59751a3ea23d74495f8c","url":"img/mofood/seeds/chili_pepper_seeds.png"},{"revision":"0306b7146bbad2adf5749bc32edaddd5","url":"img/mofood/seeds/camellia_sinensis_seeds.png"},{"revision":"b21045ec700c6a3a2b8f07e25e4b5442","url":"img/mofood/seeds/broccoli_seeds.png"},{"revision":"f83aa37455482de33c322f9a847b6067","url":"img/mofood/seeds/blueberry_seeds.png"},{"revision":"60c21ae31e8233b478bb03d7ec6d0dab","url":"img/mofood/seeds/blackberry_seeds.png"},{"revision":"ad013ebd531f8b73116e60f1274bb973","url":"img/mofood/seeds/basil_seeds.png"},{"revision":"6348e1e115a5bb2a8158925d11f10341","url":"img/mofood/seeds/barley_seeds.png"},{"revision":"4e818fa961a627cf2ac9938b9ef1beb2","url":"img/mofood/rerolls/quest_reroll.png"},{"revision":"93a07ade6ba6d029664bc65eaef5e063","url":"img/mofood/rerolls/delivery_bell.png"},{"revision":"19f8dfc9dad7bcf00ff7d64ff4b7ebed","url":"img/mofood/rerolls/boosted_consumable_reroll.png"},{"revision":"de473a0376461f7a1b372c2a5954cfe4","url":"img/mofood/pouches/small_nom_pouch.png"},{"revision":"7644fef246461b86b944db4631fc0dbb","url":"img/mofood/pouches/mini_nom_pouch.png"},{"revision":"93f783c7f421af8a92e66cde47c99e6f","url":"img/mofood/pouches/medium_nom_pouch.png"},{"revision":"7ea1936cadad27a8ee1543b174babe48","url":"img/mofood/pouches/large_nom_pouch.png"},{"revision":"34c5998aa75ad01bf4c555477bc19b61","url":"img/mofood/pouches/gigantic_nom_pouch.png"},{"revision":"5c8cdf7c046b91224fcdf08abeecece0","url":"img/mofood/kitchens/tea_pot.png"},{"revision":"c570e7e1ccea43919eff124adfb7f874","url":"img/mofood/kitchens/sushi_bar.png"},{"revision":"878b189b6dd6df9523f8f29af5e1743f","url":"img/mofood/kitchens/standard_kitchen.png"},{"revision":"b7676319872dac337ec279646b5f8f36","url":"img/mofood/kitchens/special_kitchen.png"},{"revision":"2a7d22dec8ad45315710e25a3d7e49d7","url":"img/mofood/kitchens/soup_kitchen.png"},{"revision":"1b496261ca36507c228f27a19c7e230b","url":"img/mofood/kitchens/snackbar.png"},{"revision":"0e9aee94f001ca77e2ebdfde5f30fd3f","url":"img/mofood/kitchens/salad_bar.png"},{"revision":"8c423cb5d94fb92f701158ea609194b7","url":"img/mofood/kitchens/pizza_oven.png"},{"revision":"0e3a15b3023cd00bfeb98073e0b6eb27","url":"img/mofood/kitchens/jelly_kettle.png"},{"revision":"6125051b1a88b0957224f243eaa03962","url":"img/mofood/kitchens/jam_station.png"},{"revision":"1333f2ef0375e8fe8f0d1a173911d629","url":"img/mofood/kitchens/ice_cream_maker.png"},{"revision":"7b3e2e75a4cdf9c73a4dcedf1c8487d9","url":"img/mofood/kitchens/condiments_kitchen.png"},{"revision":"1cd8483f55654d0cbe5da1ca424bae49","url":"img/mofood/kitchens/coffee_station.png"},{"revision":"df963184bf98bc3c98a8c2518013ecbb","url":"img/mofood/kitchens/candy_machine.png"},{"revision":"b1ce68049606c7cb3257ef95df61480f","url":"img/mofood/kitchens/bakery.png"},{"revision":"77af0ecf98c8a63dd90221e9323091df","url":"img/mofood/ingredients/vegetables/tomato.png"},{"revision":"a42413f70784eb15d468c1b52c27fdd6","url":"img/mofood/ingredients/vegetables/spinach.png"},{"revision":"43ff53f387be7771b32ef532a2c29a50","url":"img/mofood/ingredients/vegetables/soybean.png"},{"revision":"bd9560433a359915c7eaad32de886688","url":"img/mofood/ingredients/vegetables/scallion.png"},{"revision":"0441d41dbf7213e5b4ec9b516a9114a7","url":"img/mofood/ingredients/vegetables/red_bell_pepper.png"},{"revision":"0fa49249a47559687dc8a04d39457081","url":"img/mofood/ingredients/vegetables/pumpkin.png"},{"revision":"6e17f6453c68b9fb0fc2c34627fe0266","url":"img/mofood/ingredients/vegetables/potato.png"},{"revision":"b31c84f1883a87c7b9d5ad84161ee6ae","url":"img/mofood/ingredients/vegetables/pea.png"},{"revision":"46fa13b930c72a7835f607b315189b99","url":"img/mofood/ingredients/vegetables/onion.png"},{"revision":"0838679a96c0024e84e4348c6a402d40","url":"img/mofood/ingredients/vegetables/lettuce.png"},{"revision":"5fa95c3880190167e48c8306d996055d","url":"img/mofood/ingredients/vegetables/garlic.png"},{"revision":"34f6af5c33d8f7a2055e74de63a45876","url":"img/mofood/ingredients/vegetables/dried_kelp.png"},{"revision":"52b35b19937c94c544a22a76551cbb9f","url":"img/mofood/ingredients/vegetables/chili_pepper.png"},{"revision":"1c836df682df9b56a6a6b8596f038db6","url":"img/mofood/ingredients/vegetables/carrot.png"},{"revision":"c89b0ce0013d777f4f7ab944a8759809","url":"img/mofood/ingredients/vegetables/cabbage.png"},{"revision":"3e83f97e4dc192ec14a83a1c70cbea0e","url":"img/mofood/ingredients/vegetables/broccoli.png"},{"revision":"3e552ced36b8d1248b453a652331dc7b","url":"img/mofood/ingredients/star_ingredient/spring_rowan.png"},{"revision":"eb722cc2d47efa79f9e530cebf427a32","url":"img/mofood/ingredients/star_ingredient/spring_festival_blossom.png"},{"revision":"7e057d1af5679452c0262e1f2b0b4c01","url":"img/mofood/ingredients/star_ingredient/ophe_fruit.png"},{"revision":"8ae2182c09cdcc7e9cf7a2fe28c2bc95","url":"img/mofood/ingredients/star_ingredient/mountain_leek.png"},{"revision":"c884cb4e27afe48381a7fe2716edffb7","url":"img/mofood/ingredients/star_ingredient/miracle_calamansi.png"},{"revision":"3c170359835ceb0e1472e807afc2acf5","url":"img/mofood/ingredients/star_ingredient/ice_pawpaw.png"},{"revision":"78edeb5071b186207154f9f5759f6ee3","url":"img/mofood/ingredients/star_ingredient/fade_apple.png"},{"revision":"0142ed3ca25009744f9a9dcb20bf536b","url":"img/mofood/ingredients/star_ingredient/cavern_cawesh.png"},{"revision":"31795b48e5917b86ffc2ac41016be82b","url":"img/mofood/ingredients/spices/wasabi.png"},{"revision":"7b5885b2b7edc6ba4a054d5595e7adca","url":"img/mofood/ingredients/spices/herb_mix.png"},{"revision":"57b05fa042bcd490c24a902801a5bf77","url":"img/mofood/ingredients/spices/cinnamon.png"},{"revision":"ed32e419252cac70ee4331e0d35f2265","url":"img/mofood/ingredients/sauces/tomato_sauce.png"},{"revision":"1698794630caa69fe0cfdca8c753dfb2","url":"img/mofood/ingredients/sauces/soy_sauce.png"},{"revision":"a44c69500214e3998fd01b887d577107","url":"img/mofood/ingredients/sauces/raspberry_jam.png"},{"revision":"809b123fa411e7f88ef6e3003cceba40","url":"img/mofood/ingredients/sauces/pomegranate_preserves.png"},{"revision":"99208da21af3f3266e0b5baedd74cfa6","url":"img/mofood/ingredients/sauces/plum_jam.png"},{"revision":"c9d5d29d7f5bdfac28e1922e09f10d7a","url":"img/mofood/ingredients/sauces/pickled_cucumber.png"},{"revision":"038c51b60619f4742f48cd170f98f06d","url":"img/mofood/ingredients/sauces/pear_preserves.png"},{"revision":"2c0ed325aa9871970d9f091bf36face5","url":"img/mofood/ingredients/sauces/peach_preserves.png"},{"revision":"e44ad5827fb5596d17b0c5fcf7947961","url":"img/mofood/ingredients/sauces/orange_marmalade.png"},{"revision":"56d45630fb8142f1152a44c7a91ba131","url":"img/mofood/ingredients/sauces/mustard.png"},{"revision":"ad42746aaeb669fbf534ee126a715b75","url":"img/mofood/ingredients/sauces/miso_paste.png"},{"revision":"eeeb293a0db623fbee1d5a062df5d6b3","url":"img/mofood/ingredients/sauces/mayonnaise.png"},{"revision":"fa2c955301102e6523eca66935c5678b","url":"img/mofood/ingredients/sauces/maple_glaze.png"},{"revision":"8feb84e52ecd062d302a143926374923","url":"img/mofood/ingredients/sauces/ketchup.png"},{"revision":"2c274a5882d54105970ae38b51b6f0e8","url":"img/mofood/ingredients/sauces/gravy.png"},{"revision":"a4597c6d58bf0a8d59db0b47f09d946f","url":"img/mofood/ingredients/sauces/cranberry_preserves.png"},{"revision":"e3ed7c799be5871832eeb008990bb7e5","url":"img/mofood/ingredients/sauces/cherry_preserves.png"},{"revision":"4c05fe6b3fc228397a664e93691ad597","url":"img/mofood/ingredients/sauces/blueberry_jam.png"},{"revision":"0dfbd2fc8d6d29e84f4c33145d6f7cbc","url":"img/mofood/ingredients/sauces/blackberry_jam.png"},{"revision":"b892beec20798ce04d2897f043b4ea4f","url":"img/mofood/ingredients/sauces/bbq_sauce.png"},{"revision":"e4ea31e722d0066fca28fe19c72b1d74","url":"img/mofood/ingredients/sauces/apple_jam.png"},{"revision":"575f25b2c9bbf18ee19ef02033a12d21","url":"img/mofood/ingredients/nuts/walnut.png"},{"revision":"cb16d01d6a9da9251f4f22826b60a3f3","url":"img/mofood/ingredients/nuts/pecan.png"},{"revision":"f28e97905e19d92c3aa93bbf1009db59","url":"img/mofood/ingredients/nuts/peanut.png"},{"revision":"703f16d868b1f6a3861c99cccb7a7635","url":"img/mofood/ingredients/nuts/hazelnut.png"},{"revision":"79626536ea6fde27a979d3f30d1e8013","url":"img/mofood/ingredients/nuts/candied_nuts.png"},{"revision":"bde3573c03811da7e98eb820fe7dcfa8","url":"img/mofood/ingredients/nuts/almond.png"},{"revision":"7dc21ac72877b787ce3ea11c4dfceff9","url":"img/mofood/ingredients/mushroom/red_mushroom.png"},{"revision":"c8d614fa8a3c77a34fb64e3f2832fe9e","url":"img/mofood/ingredients/mushroom/brown_mushroom.png"},{"revision":"25775dae0dbbf8ef74da3b682c78dacf","url":"img/mofood/ingredients/meat/rabbit.png"},{"revision":"131f2e6846eeca6d9dad2fc141dd9b6e","url":"img/mofood/ingredients/meat/pepperoni.png"},{"revision":"76cd76e82c530fba57a4c457932a94a4","url":"img/mofood/ingredients/meat/ham.png"},{"revision":"dc92f49f7e080885a97e392f58664a6f","url":"img/mofood/ingredients/meat/cooked_porkchop.png"},{"revision":"28cd7ac7928f3ad92daf5dee1541a5b4","url":"img/mofood/ingredients/meat/cooked_mutton.png"},{"revision":"29fe1e9cdc1d4ba1fe102f5ac247c7c7","url":"img/mofood/ingredients/meat/cooked_chicken.png"},{"revision":"559eaf6017b3c94a7c826cc4b9ac5770","url":"img/mofood/ingredients/meat/cooked_beef.png"},{"revision":"f0872d5b46835712bb10084a5f7b1e70","url":"img/mofood/ingredients/meat/bone_marrow.png"},{"revision":"7bf45ae528e4064b741b43abb4a74f6c","url":"img/mofood/ingredients/herbs/thyme.png"},{"revision":"dc8b78d5be8a88794b768b9df2b95503","url":"img/mofood/ingredients/herbs/tea_leaf.png"},{"revision":"c91ca67bf570da394d639e306fd8e2d3","url":"img/mofood/ingredients/herbs/rosemary.png"},{"revision":"314f2edfe7b78890b9e943dd7bb3294f","url":"img/mofood/ingredients/herbs/peppermint.png"},{"revision":"3dd05fd3e009e5fcd1e266e0f13c3eeb","url":"img/mofood/ingredients/herbs/oregano.png"},{"revision":"209eb663c74a43690550e625d2e72081","url":"img/mofood/ingredients/herbs/mint_leaf.png"},{"revision":"1766d443fa44d92d0819ba5304569971","url":"img/mofood/ingredients/herbs/cilantro.png"},{"revision":"a3a5ffe6e4b34e2b4792a4b4ee72956e","url":"img/mofood/ingredients/herbs/basil.png"},{"revision":"656ea1120e3b4b8a653ab24ee19870cb","url":"img/mofood/ingredients/grain/wheat.png"},{"revision":"1a2f395e7f07d5f4fde90adfae9519b2","url":"img/mofood/ingredients/grain/rice.png"},{"revision":"b6acc33267f40d5ab44597cb54029ad5","url":"img/mofood/ingredients/grain/corn.png"},{"revision":"f78326e3197af6c860395e5636116b10","url":"img/mofood/ingredients/fruits/strawberry.png"},{"revision":"547a0df53d7f8366900e9f7ab4a2014c","url":"img/mofood/ingredients/fruits/pomegranate.png"},{"revision":"b6f03bcb93971e20307e2d238cb4abe1","url":"img/mofood/ingredients/fruits/plum.png"},{"revision":"8b2f8459e6d9b5da4ab0de57cc28a009","url":"img/mofood/ingredients/fruits/pineapple.png"},{"revision":"56bbe0dd84e23370691d502c3f149d6e","url":"img/mofood/ingredients/fruits/pear.png"},{"revision":"65bcd3eff61c0e92a65deff15b302231","url":"img/mofood/ingredients/fruits/peach.png"},{"revision":"50bb8d96fe85597c8884b2cec96b1fae","url":"img/mofood/ingredients/fruits/orange.png"},{"revision":"e4b74576cb140c20598214f79d2d4df0","url":"img/mofood/ingredients/fruits/olive.png"},{"revision":"fc5c9d041d5c0348231d6310c10513c4","url":"img/mofood/ingredients/fruits/melon.png"},{"revision":"6a3be297059fccdad770e655937d52cc","url":"img/mofood/ingredients/fruits/lime.png"},{"revision":"e2fbaad3e5220ba77cc67a9acb1c81c5","url":"img/mofood/ingredients/fruits/lemon.png"},{"revision":"dc17c6f42a33698309ee38393f6064f5","url":"img/mofood/ingredients/fruits/cucumber.png"},{"revision":"4f8ad6726332dbb9e9525c1c697a1c8d","url":"img/mofood/ingredients/fruits/cocoa_beans.png"},{"revision":"368fc298485f856d3b3fbedfd2cad0c7","url":"img/mofood/ingredients/fruits/cherry.png"},{"revision":"ae40cd57896861a55521f7d97429158a","url":"img/mofood/ingredients/fruits/banana.png"},{"revision":"bc1bf0cb33291134fc91ca072a65db46","url":"img/mofood/ingredients/fruits/apple.png"},{"revision":"c9a84ad6d5e69564deeae433fb6192bc","url":"img/mofood/ingredients/fish/salmon_roe.png"},{"revision":"fe6b2ce1b11c036b8c6c2e7235be0e03","url":"img/mofood/ingredients/fish/salmon.png"},{"revision":"68f7613c5941b354f283f58a0b831df1","url":"img/mofood/ingredients/fish/cod.png"},{"revision":"426bf1a2202b12f60815ab350a71e81c","url":"img/mofood/ingredients/dairy_shelf/peanut_butter.png"},{"revision":"d6fabaefe6f64a77e352ad191d09d719","url":"img/mofood/ingredients/dairy_shelf/milk_bucket.png"},{"revision":"3915b61ff342d549120902de595b9ee1","url":"img/mofood/ingredients/dairy_shelf/heavy_cream.png"},{"revision":"89717c2d12f907cce19d827b5a3a2802","url":"img/mofood/ingredients/dairy_shelf/garlic_butter.png"},{"revision":"17bdf55c54cdd39de3a16981f18bb694","url":"img/mofood/ingredients/dairy_shelf/chocolate_syrup.png"},{"revision":"33bfdb5a0c629f4edc55cb98b8ecb92a","url":"img/mofood/ingredients/dairy_shelf/chocolate.png"},{"revision":"64a856449e07c185c119455af8acb6c0","url":"img/mofood/ingredients/dairy_shelf/cheese.png"},{"revision":"a3d5548b693aa47096a985ce93c98d97","url":"img/mofood/ingredients/dairy_shelf/butter.png"},{"revision":"ac1ca9cb94a2e0eb73a895b3577fcdf4","url":"img/mofood/ingredients/brewing/vodka_mash.png"},{"revision":"7ebc842061d3f0868c9871b43b6422ba","url":"img/mofood/ingredients/brewing/shubo.png"},{"revision":"35988987bd04fd90e78bf299a1c6fb1f","url":"img/mofood/ingredients/brewing/rice_mash.png"},{"revision":"cc362d274a6015bfc48e60fa6ca82b25","url":"img/mofood/ingredients/brewing/koji_mold.png"},{"revision":"9a40fda57b94d46c9ea94f545612d623","url":"img/mofood/ingredients/brewing/hops.png"},{"revision":"c171841aad5c83f54be6f147ac4071d1","url":"img/mofood/ingredients/brewing/barley_mash.png"},{"revision":"8b004bb0029ea55a457abab48e984fb8","url":"img/mofood/ingredients/brewing/barley_grain.png"},{"revision":"55f1c6437cce7a28acd533e9cd374626","url":"img/mofood/ingredients/berries/red_grape.png"},{"revision":"77c7917f2c5b0ef35e73de955a4ea620","url":"img/mofood/ingredients/berries/raspberry.png"},{"revision":"12daf4e70177e1c64b525cc32198a36e","url":"img/mofood/ingredients/berries/cranberry.png"},{"revision":"9d973182bc2aa5787509efe111d2ed69","url":"img/mofood/ingredients/berries/blueberry.png"},{"revision":"49540d1cd8ea748c4411332d89f32ea2","url":"img/mofood/ingredients/berries/blackberry.png"},{"revision":"3e7435593146cca21dcb1855cd0df495","url":"img/mofood/ingredients/base_ingredients/yeast.png"},{"revision":"f8adb02be9e008b143632f6e943e0a1c","url":"img/mofood/ingredients/base_ingredients/water_bucket.png"},{"revision":"fa719947a948fc35d740209fc9463c12","url":"img/mofood/ingredients/base_ingredients/wasabi_paste.png"},{"revision":"743005b7cfbf039447f9e111f0ec8024","url":"img/mofood/ingredients/base_ingredients/vinegar.png"},{"revision":"1ceb0dae4f516d6aa08ee9777e33469e","url":"img/mofood/ingredients/base_ingredients/vanilla.png"},{"revision":"ca7e34137591d6c7b18e580670810bcf","url":"img/mofood/ingredients/base_ingredients/tortilla.png"},{"revision":"71bdd04d85e1e9bcd11f844f3e8e447a","url":"img/mofood/ingredients/base_ingredients/sugar.png"},{"revision":"1997095557a43eddd43ce7237d79619d","url":"img/mofood/ingredients/base_ingredients/strawberry_jelly.png"},{"revision":"9811f7f7b2069c9c5b38aeaa351a061b","url":"img/mofood/ingredients/base_ingredients/sprinkles.png"},{"revision":"e07ca772cce2c849f2829a4b209a8a65","url":"img/mofood/ingredients/base_ingredients/salt.png"},{"revision":"eadcb65f1004b5c7008da1815deba97d","url":"img/mofood/ingredients/base_ingredients/pizza_dough.png"},{"revision":"2f6ba73b162001f20690460347a1c207","url":"img/mofood/ingredients/base_ingredients/pepper.png"},{"revision":"d825ca6d8813287f507847498824111f","url":"img/mofood/ingredients/base_ingredients/peach_syrup.png"},{"revision":"87a251228c6b8d4c12dcdd96dcf57adb","url":"img/mofood/ingredients/base_ingredients/maple_syrup.png"},{"revision":"6c2b9c58fcb249a05768082334101c58","url":"img/mofood/ingredients/base_ingredients/lemon_juice.png"},{"revision":"0c31b5df789b6d1154d901874a9b094b","url":"img/mofood/ingredients/base_ingredients/ice.png"},{"revision":"dc3e62f2136be7ec9d7befd55763a073","url":"img/mofood/ingredients/base_ingredients/honey_bottle.png"},{"revision":"8dde704a6a88075dbd6835102ae16046","url":"img/mofood/ingredients/base_ingredients/gelatin.png"},{"revision":"d13c5a643f770ab1b727a1f9f94bf37b","url":"img/mofood/ingredients/base_ingredients/flour.png"},{"revision":"b82e6c8d045f31d64de93a33faa3a64c","url":"img/mofood/ingredients/base_ingredients/egg_white.png"},{"revision":"8411196403116fa0f16024b659e61003","url":"img/mofood/ingredients/base_ingredients/egg.png"},{"revision":"263fd5bea34f70738be1a3c49df41a5a","url":"img/mofood/ingredients/base_ingredients/cream_of_tartar.png"},{"revision":"a1d661d4565229a3e7e92cd1f4068fec","url":"img/mofood/ingredients/base_ingredients/corn_syrup.png"},{"revision":"211b92b149c93b6479cee736bbdfed4f","url":"img/mofood/ingredients/base_ingredients/coffee_ground.png"},{"revision":"a25cccfbd7d892ec48f5fbb9ef417188","url":"img/mofood/ingredients/base_ingredients/coffee_bean.png"},{"revision":"f527260563590cd62e22b6a75e260381","url":"img/mofood/ingredients/base_ingredients/caramel.png"},{"revision":"294a6f5cfcee8c43c081e7031922f35e","url":"img/mofood/ingredients/base_ingredients/bread.png"},{"revision":"d9572dfae1539cc1b65116adde42763c","url":"img/mofood/consumables/tea_pot/winter_berry_tea.png"},{"revision":"4b70a7643d7e8bff1a5eacf0828ef970","url":"img/mofood/consumables/tea_pot/vanilla_chai.png"},{"revision":"3a6eb7ce8e88053100f77bd0e2bedb75","url":"img/mofood/consumables/tea_pot/strawberry_bubble_tea.png"},{"revision":"b115bb54203ece9acbadfca6bdfa37dc","url":"img/mofood/consumables/tea_pot/raspberry_bubble_tea.png"},{"revision":"666f55a542db076890404c89c1938376","url":"img/mofood/consumables/tea_pot/pomegranate_tea.png"},{"revision":"2f8ea8e484a9d3ac2b03ee05d22537ab","url":"img/mofood/consumables/tea_pot/peach_flower_tea.png"},{"revision":"eb47d5955833452cddb9e5c0f3f1efde","url":"img/mofood/consumables/tea_pot/mint_tea.png"},{"revision":"d644265f1fa8d75c25e101798f401226","url":"img/mofood/consumables/tea_pot/honey_lemon_tea.png"},{"revision":"fba1cac06d705eb1d7e9de723107b61c","url":"img/mofood/consumables/tea_pot/cranberry_tea.png"},{"revision":"a2bafdac919fa27ff8997536b4614520","url":"img/mofood/consumables/tea_pot/citrus_iced_tea.png"},{"revision":"5d68c6307aef45393500d41a44d9f67b","url":"img/mofood/consumables/tea_pot/blueberry_iced_tea.png"},{"revision":"0f6e0556767ad5d5199def83a45574a3","url":"img/mofood/consumables/sushi_bar/salmon_nigiri.png"},{"revision":"04d3bddc582429c57412f206731296e2","url":"img/mofood/consumables/sushi_bar/salmon_ikura.png"},{"revision":"b5c9dc08e90ec564f9759a57c85c71c9","url":"img/mofood/consumables/sushi_bar/cod_nigiri.png"},{"revision":"1c96e58e23728228f39638c34837e3c7","url":"img/mofood/consumables/standard_kitchen/watermelon_slush.png"},{"revision":"b492c76810b9676e47a0eecff9895a19","url":"img/mofood/consumables/standard_kitchen/veggie_burger.png"},{"revision":"cffcc4b8249761e925bf93bea5d5a084","url":"img/mofood/consumables/standard_kitchen/stuffed_bell_pepper.png"},{"revision":"25fc52a1cf8e13eb8031d80a8fc628a1","url":"img/mofood/consumables/standard_kitchen/spiced_cider.png"},{"revision":"7f2e8d7a4d2324616c0a373ad31a5463","url":"img/mofood/consumables/standard_kitchen/roast_beef_sandwich.png"},{"revision":"f31d57b67a6ad4a50297181281634aa8","url":"img/mofood/consumables/standard_kitchen/peanut_butter_raspberry_sandwich.png"},{"revision":"f6e611504689a68af21a51f9330a48ec","url":"img/mofood/consumables/standard_kitchen/peanut_butter_jelly_sandwich.png"},{"revision":"3667a7cd24d19ddc09145c8b7f59260c","url":"img/mofood/consumables/standard_kitchen/peanut_butter_blueberry_sandwich.png"},{"revision":"93926b34ce5c244e08f7f09bf9e05b2f","url":"img/mofood/consumables/standard_kitchen/peanut_butter_banana_sandwich.png"},{"revision":"fc59c77152f69408e32472cd0421c62a","url":"img/mofood/consumables/standard_kitchen/hot_chocolate.png"},{"revision":"30d610f3f55dd1c6c3c6e236593adab0","url":"img/mofood/consumables/standard_kitchen/ham_sandwich.png"},{"revision":"c13677ad4febf7fa73156a95a387708c","url":"img/mofood/consumables/standard_kitchen/grilled_chicken_sandwich.png"},{"revision":"a6b0badeb51c4c41f9f3c5403013a44f","url":"img/mofood/consumables/standard_kitchen/grilled_cheese.png"},{"revision":"f80e561612c3818b4fc7ad4e705bb3d2","url":"img/mofood/consumables/standard_kitchen/elote.png"},{"revision":"6c42b39e80258855e710ca16bb813dc2","url":"img/mofood/consumables/standard_kitchen/ceviche.png"},{"revision":"cc19961c62b3f310078bb9bd12af5dcd","url":"img/mofood/consumables/standard_kitchen/blt_sandwich.png"},{"revision":"d109d0da9c000c7c2e24bd91efe1b9f4","url":"img/mofood/consumables/soup_kitchen/tomato_soup.png"},{"revision":"b0e39d6e80120717464dd6fcca5d2871","url":"img/mofood/consumables/soup_kitchen/spinach_soup.png"},{"revision":"715ccae0a4f5ea54ebcb0591534a1390","url":"img/mofood/consumables/soup_kitchen/pumpkin_soup.png"},{"revision":"e99b0e6c6608bd268048689bd46f1c6a","url":"img/mofood/consumables/soup_kitchen/miso_soup.png"},{"revision":"bf2f0b1213cd9ac8495647f6d0160d82","url":"img/mofood/consumables/soup_kitchen/leek_and_potato_soup.png"},{"revision":"9f20b840485dcca1078df24b69202916","url":"img/mofood/consumables/soup_kitchen/harvest_stew.png"},{"revision":"e5692d61a94c60f43bde218dae7ad9ae","url":"img/mofood/consumables/soup_kitchen/french_onion_soup.png"},{"revision":"d41785081fab463d714ecf3ee6db1c2e","url":"img/mofood/consumables/soup_kitchen/egg_drop_soup.png"},{"revision":"9e800ad1c2f3fd62936ae46d8dae610d","url":"img/mofood/consumables/soup_kitchen/cream_of_mushroom_soup.png"},{"revision":"e86a35419f296925f7cfbca96917507b","url":"img/mofood/consumables/soup_kitchen/corn_chowder.png"},{"revision":"5d7552fa0ffa57a8a0c92ddcf168eb12","url":"img/mofood/consumables/soup_kitchen/chicken_vegetable_soup.png"},{"revision":"0f962dbd1370626bdea840560b518541","url":"img/mofood/consumables/soup_kitchen/broccoli_cheddar_soup.png"},{"revision":"f315caa028b02027860a04e51f798de3","url":"img/mofood/consumables/snackbar/pretzel_bites.png"},{"revision":"e492b6e447b374ebe488e464b4fcdb2a","url":"img/mofood/consumables/snackbar/poutine.png"},{"revision":"a0606ba47cb009beacb9f5a7bbc6d917","url":"img/mofood/consumables/snackbar/popcorn.png"},{"revision":"268039f9cabb61326114380bfc0dbe01","url":"img/mofood/consumables/snackbar/onion_rings.png"},{"revision":"c3af0c31657d7c80572aeb0c30ad23f1","url":"img/mofood/consumables/snackbar/nachos.png"},{"revision":"72359f83669b7cb23a6771b0bd66a6ce","url":"img/mofood/consumables/snackbar/loaded_fries.png"},{"revision":"52ac7bd93f5c37e219a5109b093ad244","url":"img/mofood/consumables/snackbar/frikandel.png"},{"revision":"06751ba6900fc4f21c8c3f77a97a7652","url":"img/mofood/consumables/snackbar/fries.png"},{"revision":"c299515ad5b9097d1539c4f1950d7597","url":"img/mofood/consumables/snackbar/doner_kebab.png"},{"revision":"5ee014ed06d0e5c5da57edc375a63f26","url":"img/mofood/consumables/snackbar/corn_dog.png"},{"revision":"d4987a1d56ef8ea14ae7ecf902c0544a","url":"img/mofood/consumables/snackbar/cheese_popcorn.png"},{"revision":"826d8ff74f7d23fbbed1fdaa29581c6b","url":"img/mofood/consumables/snackbar/butter_popcorn.png"},{"revision":"88c98ab46e77ed05716a19cd5bd26036","url":"img/mofood/consumables/salad_bar/tropical_fruit_basket.png"},{"revision":"5bc76b7e30045babe616ffd50cba20e8","url":"img/mofood/consumables/salad_bar/potato_salad.png"},{"revision":"2d4a38e51d765a6e696b72d332cb1fa9","url":"img/mofood/consumables/salad_bar/mediterranean_salad.png"},{"revision":"9000c65561d07844d652b11b630d16fc","url":"img/mofood/consumables/salad_bar/herb_salad.png"},{"revision":"9447660901d572fbaa390786e9891e0f","url":"img/mofood/consumables/salad_bar/herb_garden_salad.png"},{"revision":"647c411a7cc9554839f32657baac279c","url":"img/mofood/consumables/salad_bar/greek_salad.png"},{"revision":"d3127196ba1ad2a31e0b15617f000971","url":"img/mofood/consumables/salad_bar/fruit_salad.png"},{"revision":"deab38bde4f4b1cf8970691ee36fddb3","url":"img/mofood/consumables/salad_bar/cucumber_tomato_salad.png"},{"revision":"4d3a8798a4fc6a0e5f8ae5154e36a810","url":"img/mofood/consumables/salad_bar/cucumber_salad.png"},{"revision":"86ecc58beb5d501da8ce3547b349ebe8","url":"img/mofood/consumables/salad_bar/cobb_salad.png"},{"revision":"fe2391133396bc08ec835ce0f9822d82","url":"img/mofood/consumables/salad_bar/citrus_salad.png"},{"revision":"f96bf7d879c37bad7d77f2fe2f3b486b","url":"img/mofood/consumables/salad_bar/caesar_salad.png"},{"revision":"449b8efd33be324aae5fc73365b636f3","url":"img/mofood/consumables/salad_bar/berry_spinach_salad.png"},{"revision":"3f7f3ab47b3c539e64494faee7ab3148","url":"img/mofood/consumables/pizza_oven/veggie_pizza.png"},{"revision":"5924f29cd39f833cf83ef99a0789ce48","url":"img/mofood/consumables/pizza_oven/pineapple_ham_pizza.png"},{"revision":"4eeb5edc54237d4d6ddc42d51986e322","url":"img/mofood/consumables/pizza_oven/pepperoni_pizza.png"},{"revision":"c523db0e83bbf0b5c8bb6d83621ec6f2","url":"img/mofood/consumables/pizza_oven/olive_pizza.png"},{"revision":"83dcedc2f9e5cd8b0c59e6e19aa7b305","url":"img/mofood/consumables/pizza_oven/mushroom_pizza.png"},{"revision":"1465056d08df8d18d19f4cd887bbd25c","url":"img/mofood/consumables/pizza_oven/meat_lovers_pizza.png"},{"revision":"e21361bae2b853fbe7ec483cd60ec225","url":"img/mofood/consumables/pizza_oven/margherita_pizza.png"},{"revision":"44ea24569a003746f4ec15f0d155aa8c","url":"img/mofood/consumables/pizza_oven/four_cheese_pizza.png"},{"revision":"af5400bc2d59abcad595f571ef86e8eb","url":"img/mofood/consumables/pizza_oven/bbq_chicken_pizza.png"},{"revision":"5f3eb56df02a06a41bbf80411bd6f4e8","url":"img/mofood/consumables/ice_cream_maker/strawberry_sundae.png"},{"revision":"77a645507dda0edf9b76ff543a43b484","url":"img/mofood/consumables/ice_cream_maker/melon_sundae.png"},{"revision":"89dc0653c4bf7ed94e29462339c6aaa1","url":"img/mofood/consumables/ice_cream_maker/maple_sundae.png"},{"revision":"fc633d220af740ada0e7ba5d2cb09894","url":"img/mofood/consumables/ice_cream_maker/lemon_sundae.png"},{"revision":"8cba32632fef7170d2becf517e2b4a8f","url":"img/mofood/consumables/ice_cream_maker/chocolate_sundae.png"},{"revision":"488c0ba035c7db0eb3aeb5a7f1529b5a","url":"img/mofood/consumables/ice_cream_maker/cherry_sundae.png"},{"revision":"029c3223ee11d5e403fb1a9b43a81abc","url":"img/mofood/consumables/ice_cream_maker/blueberry_sundae.png"},{"revision":"40b0d39a57f01a02bec0d7a8f911a40c","url":"img/mofood/consumables/ice_cream_maker/blackberry_slush.png"},{"revision":"c89070d3d3607b995221719e984ca3d3","url":"img/mofood/consumables/ice_cream_maker/berry_swirl_sundae.png"},{"revision":"1e44f2ac8324b59256078dc6b055855f","url":"img/mofood/consumables/ice_cream_maker/banana_split.png"},{"revision":"4a47b6d83cc40188953109ed545e62f5","url":"img/mofood/consumables/coffee_station/vanilla_latte.png"},{"revision":"0a41802437b10b2a2ff4dc496f8be901","url":"img/mofood/consumables/coffee_station/strawberry_creme_frap.png"},{"revision":"096e634527abda1cb87e447691c84db6","url":"img/mofood/consumables/coffee_station/salted_caramel_creme_cold_brew.png"},{"revision":"6cacc9b9bab4b24d3953b8bc61b02136","url":"img/mofood/consumables/coffee_station/mocha_cookie_crumble_frap.png"},{"revision":"48d47aedad779e15bd84f72e3c121699","url":"img/mofood/consumables/coffee_station/maple_latte.png"},{"revision":"a434c1c524890811028f41acbd98816e","url":"img/mofood/consumables/coffee_station/iced_mocha.png"},{"revision":"fbaa9be44853c8ab8508d1c6ca22735c","url":"img/mofood/consumables/coffee_station/honey_cold_brew.png"},{"revision":"f2d6509abc49ccb7674f71affd66d930","url":"img/mofood/consumables/coffee_station/hazelnut_coffee.png"},{"revision":"b06867eb61135fd0a27ea64ca010982a","url":"img/mofood/consumables/coffee_station/coffee.png"},{"revision":"7f956700724c3d79ce9ad645bcfcc61f","url":"img/mofood/consumables/coffee_station/caramel_latte.png"},{"revision":"a632d38bab6acc8d33d15f1f760fd971","url":"img/mofood/consumables/candy_machine/peppermint_bark.png"},{"revision":"3c70b99b16d7b2ee994b6291dd69e1da","url":"img/mofood/consumables/candy_machine/marshmallow.png"},{"revision":"c1ed425bd27c82b87f0ee18930884cba","url":"img/mofood/consumables/candy_machine/lollipop.png"},{"revision":"7be33e6de5f7439120b31e3456a420f4","url":"img/mofood/consumables/candy_machine/lemon_gummybear.png"},{"revision":"0794dfa6426b9e31ec637cb2d7d86d0d","url":"img/mofood/consumables/candy_machine/kinder_suprise.png"},{"revision":"9ea60e3c3aa329eaade0bf754173d45a","url":"img/mofood/consumables/candy_machine/jellybeans.png"},{"revision":"1d4cf797e3a5b06bc2d6112349dd8b42","url":"img/mofood/consumables/candy_machine/chocolate_covered_cherry.png"},{"revision":"c2f839af690df2a7f628f14dd050afa5","url":"img/mofood/consumables/candy_machine/cherry_gummybear.png"},{"revision":"dd2007b9286282a0f895ace24fd2d3b3","url":"img/mofood/consumables/candy_machine/caramel_apple.png"},{"revision":"cbd6f2a9341a738401af58b3a34fefb9","url":"img/mofood/consumables/candy_machine/blueberry_gummybear.png"},{"revision":"78d96534b975e2c850472c02bbce50c1","url":"img/mofood/consumables/candy_machine/apple_gummybear.png"},{"revision":"3425cc46c6f22745b43c703287c98f90","url":"img/mofood/consumables/bakery/vanilla_rice_pudding.png"},{"revision":"8fb43f0c52def17156b3546d42bf0876","url":"img/mofood/consumables/bakery/strawberry_rice_pudding.png"},{"revision":"312574de12ad72df9af98a23680f8fe6","url":"img/mofood/consumables/bakery/strawberry_cake.png"},{"revision":"42eb02353e1ca0f96012b6f6f9cb571a","url":"img/mofood/consumables/bakery/sprinkled_cookie.png"},{"revision":"0a3ee0e413306cd86760526c57f1c38b","url":"img/mofood/consumables/bakery/spooky_pumpkin_pie.png"},{"revision":"05409c8ff7e124d617b002179738fd0e","url":"img/mofood/consumables/bakery/pancakes.png"},{"revision":"4a38bf5e7aedf62a8dde3595b41afefa","url":"img/mofood/consumables/bakery/maple_muffin.png"},{"revision":"bb23c2b89122bdcafb950c53ac768138","url":"img/mofood/consumables/bakery/maple_biscuit.png"},{"revision":"05789744557bebdc6ef5550b6aafb127","url":"img/mofood/consumables/bakery/lemon_tart.png"},{"revision":"b2ff2196174880ba710940fc0d59645e","url":"img/mofood/consumables/bakery/lemon_scone.png"},{"revision":"5126a34b209ebb2fdd9a49268b0acfd0","url":"img/mofood/consumables/bakery/lemon_cake.png"},{"revision":"6e43ae9be1e6704d6f7122c809184919","url":"img/mofood/consumables/bakery/honey_tart.png"},{"revision":"22ff44c2436569c30284140c6e26d696","url":"img/mofood/consumables/bakery/french_macarons.png"},{"revision":"3b396dc04ec69c02ff35c941123a5bb1","url":"img/mofood/consumables/bakery/cranberry_muffin.png"},{"revision":"034ba5c1778bccc9c5e7d383a491506a","url":"img/mofood/consumables/bakery/coffee_cake.png"},{"revision":"3586804242bb65ade54d9c0937f1a4f2","url":"img/mofood/consumables/bakery/cinnamon_roll.png"},{"revision":"dcc8ec873e4d4271c3a76d07ee5a14d3","url":"img/mofood/consumables/bakery/cinnamon_rice_pudding.png"},{"revision":"9cb61b1b26e3eb5752f03f9621054a76","url":"img/mofood/consumables/bakery/chocolate_rice_pudding.png"},{"revision":"daff172ad06e9e4646ed649742a64e84","url":"img/mofood/consumables/bakery/chocolate_chip_cookie.png"},{"revision":"0e27169697d61075779ba941dc63680d","url":"img/mofood/consumables/bakery/chocolate_cake.png"},{"revision":"fddfa876120c98048570d0ee4777d98a","url":"img/mofood/consumables/bakery/carrot_muffin.png"},{"revision":"9ab117ed5bd02d6d7bdaf8053d2038d4","url":"img/mofood/consumables/bakery/brownies.png"},{"revision":"2ab3bbf314a585598d1a6320b334f122","url":"img/mofood/consumables/bakery/blueberry_muffin.png"},{"revision":"7267b88bf612ca87db6dc015a782b39a","url":"img/mofood/consumables/bakery/blackberry_tart.png"},{"revision":"ce08d075e030b359ad4370f873b7d000","url":"img/mofood/consumables/bakery/blackberry_muffin.png"},{"revision":"ec293296f1a65e2289e52d12646f85e6","url":"img/mofood/consumables/bakery/birthday_cake.png"},{"revision":"ac095b958aa96f2c75e6d7881c1b79c7","url":"img/mofood/consumables/bakery/banana_nut_muffin.png"},{"revision":"06b5231cbb169faa8993decabd969e57","url":"img/mofood/consumables/bakery/bagel.png"},{"revision":"2a2ac82c87ba5281f3ba1ae1aca4e3cd","url":"img/mofood/consumables/bakery/apple_turnover.png"},{"revision":"2351668dcd7e16debd2cbc443a45ac59","url":"img/mofood/consumables/bakery/apple_pie.png"},{"revision":"fbd562ed24134367dd9aef0ce2c8f2d3","url":"img/mofood/bonsais/uncommon_unidentified_bonsai.png"},{"revision":"65c6aaa33b73a6df248aa328604a401d","url":"img/mofood/bonsais/rare_unidentified_bonsai.png"},{"revision":"1ed95b5acd0ac35b2b31de53244156f4","url":"img/mofood/bonsais/mythic_unidentified_bonsai.png"},{"revision":"562fc01371977e1b72a8692a165ef55c","url":"img/mofood/bonsais/legendary_unidentified_bonsai.png"},{"revision":"44d6301873a18e8e664be3b5a301f30b","url":"img/mofood/bonsais/epic_unidentified_bonsai.png"},{"revision":"e39101d76d5db5ef1514d600a0117ec8","url":"img/mofood/bonsais/divine_unidentified_bonsai.png"},{"revision":"c70876b8e0d32214b8b7bee3ff1577ee","url":"img/mofood/bonsais/common_unidentified_bonsai.png"},{"revision":"f5019d68b557f54b6407fe86945ad63a","url":"assets/images/warppad_use-53e424d4f6d6be9401680275380f0e4e.gif"},{"revision":"6ef5bc1016003771ae06f113f033332a","url":"assets/images/warp_gui-18c9b909763812fbce035f4685887e99.png"},{"revision":"4c53135bb43c87c8c88ffd4720acb142","url":"assets/images/wand_gif_2-35e0d6a274c34e7ed1a2362f8c59ac67.gif"},{"revision":"ba6c255a4487e9c035e6c18db1fcba3a","url":"assets/images/wand_gif_1-37cb3135b935c2926fb0f8bef28c9776.gif"},{"revision":"36c37288e1cb75564929ccff8ca4d47a","url":"assets/images/upload_screen-1937cbf35fe2e981902c60af9f58e2b6.png"},{"revision":"0900bd4641d6bfc4e76992a32818c52e","url":"assets/images/squaremap-96df74877333154a5f5b2ded67606438.png"},{"revision":"0e5d68bc9128a893873612b427e90933","url":"assets/images/season_tracker_menu_hover-e673fe0490c345cadb6b8302b47eb2b0.png"},{"revision":"8ba2b330d35f4bcf6ee74baa3b2b733b","url":"assets/images/season_crops-5311a4b12be590ebf9bc06456ee41974.png"},{"revision":"4571108bf619a4817a23100810726ee4","url":"assets/images/rtp_parrot-8f7744f3b9f15ec35d385923f9e1150e.png"},{"revision":"d17ca8de3e898abd8736fc0d6962baef","url":"assets/images/rtp_gui-9b43b676ac75d773a819ea7105096d48.png"},{"revision":"6fb27bc553c8df5cd6431f8f79b71304","url":"assets/images/quest_menu-f262aef68a35c2c935df025532456134.png"},{"revision":"12d7d3d99844899289744c85843a4518","url":"assets/images/pr_screen-4f05c17bee5acd4ff369522b78eb1c3f.png"},{"revision":"6ce177cc34ba8ea43a8adc562ebd8553","url":"assets/images/outpost_list-2c134a1f73eb417d5933f135b018fbfa.png"},{"revision":"fa7504100a87a5c926997b79225399a6","url":"assets/images/npc_seed_seller_sally-6bcc5e099c1b1490dda8df815a6c8746.png"},{"revision":"e08c12c8962d7886bb5ff1d3aa62f43c","url":"assets/images/npc_mogroceries_employee-82aecd7c34432e7bbbdfc8a05ffa5433.png"},{"revision":"8ac46c0d31e61595ad2e6e0064b32ef3","url":"assets/images/npc_merchant_mando-af6b1d7d5380649811fa9a8d16da3c32.png"},{"revision":"f75ebd10978c48929788e09aafbc0836","url":"assets/images/npc_homebrew_master-26d700fc1aa5b4d25cf3c371d63c3c51.png"},{"revision":"cdf3e2b595bbbc8fbfa78ca28713b020","url":"assets/images/npc_growthman_ging-9e4d60152ab5dc3c0d57f9682182bf53.png"},{"revision":"45421d474b041a1bd575c323e4df487b","url":"assets/images/npc_booster_ben-e9bfbd62cb4756f5c35260aca855cb80.png"},{"revision":"cbb3c2a49043ac7940ee0c88ca848271","url":"assets/images/npc_bonsai_ben-aa4050878f47a367d7c0bcb1f99fa028.png"},{"revision":"00c852ea4ece790c2b021c0e78747c62","url":"assets/images/new_pr_button-656e9d34fcca8fca4f102826db1ff64c.png"},{"revision":"30f585b14fc83961accf898f20d8cd3e","url":"assets/images/my_pet-3ab5877bda37dd37f38f1571376cf10e.png"},{"revision":"42f1b15f8ba60b7800c9e0d6468f2c4f","url":"assets/images/milestone_crop-a969164a074048657c87596920918114.png"},{"revision":"2c769dde8d4a75d71f7246f8419d07bb","url":"assets/images/jobs_menu-d8145b95937ef7399449080a60642c6c.png"},{"revision":"540574bd635fbdc44ffbd0fb12470b2b","url":"assets/images/item_collector-2d38625e7648a9de538bfd76d4f93821.png"},{"revision":"b91f7e0c9495ba838a9402997ecea127","url":"assets/images/growth_stage_message-b3efc141df3a1268844656b28c5409ed.png"},{"revision":"8c9b4f210fc8069ec58808cdf6fe855e","url":"assets/images/gps_pylon-1cc63ab175b86d9eb002ef59d28b543d.png"},{"revision":"8ef8b26252b53fbe640852278e668f0b","url":"assets/images/file_upload_button-bba09cdcbd75486342fb156974ff5056.png"},{"revision":"4fbbf9d7a5d424563114fca268477a1d","url":"assets/images/event_spring_festival-74c88c026854fe9d1f5483d5d3406cee.png"},{"revision":"8739332ac36ad2a0a0fc1186fb440ac2","url":"assets/images/event_merchants_fortune-017703600275cee82d8cd9392e4f6eab.png"},{"revision":"ec55d0fd7d490eddb7e7753bd4593e45","url":"assets/images/event_easter_carrot_schedule-cdae091ab6b4bd446a65ed625d4a452f.png"},{"revision":"ba493956bec2fec9249af084aed4a4dc","url":"assets/images/event_easter_carrot_reward_claims-d0a123f05a864342e9f756b8034b59b8.png"},{"revision":"4a90bf024bb07122486e7a6c989d55bc","url":"assets/images/event_easter_carrot_milestone-a918e73ee94180cbda3308fa91ca5d83.png"},{"revision":"bbbfa04b036b2c487fc07bac4bd8a23e","url":"assets/images/event_easter_carrot_info-d81a8b4c31e139a6ecff3e24dd23fd22.png"},{"revision":"d97f69abdf394574e517870a184b8987","url":"assets/images/event_easter_carrot_community_goal-f38d16517ce18c68422a1f1818c63810.png"},{"revision":"cf45bc50cf8515a1ad3244bc5ae92616","url":"assets/images/event_easter_carrot-d987b8d75fce13703f7417346131c8a1.png"},{"revision":"08988d3327b90016c3804d3d8b89f6a9","url":"assets/images/event_autumn_harvest-b6dab1f31474c055158fe69e929bb512.png"},{"revision":"da4756a782a0751775471b3752f64d6d","url":"assets/images/elevator_plate_alternate-5a9bef3719dd72f203e92c75cd94b11e.png"},{"revision":"0a804c6df874be5292945471e2ad0e49","url":"assets/images/elevator_plate-08da3b8d989fc25f8f764b7f09f221ab.png"},{"revision":"48fa45cf792e5d48824f1b949bc31e26","url":"assets/images/create_pr_button-63fe879120121122b1a6effbfced84a2.png"},{"revision":"1972427250addee2324e0f50809ec1fa","url":"assets/images/commit_screen-b531bd18d230e22b93bbe58e23af6b6b.png"},{"revision":"a09b404fbe58e4eec9a67a52697ef558","url":"assets/images/auction_house-8a92e8b0e8679063e1fd87dbacbcd457.png"},{"revision":"3a5e0ba804e4033bc07551d978e9e020","url":"assets/images/artmap-logo-76a30013c2dfdf721999264e5d14a1c6.png"},{"revision":"854e20ce32e803832d92ecc52bed64f2","url":"assets/images/art-map-chart-455f75d727a6a2460b5c3e44f20953f5.png"}];
    const controller = new workbox_precaching__rspack_import_0.PrecacheController({
        // Safer to turn this true?
        fallbackToNetwork: true,
    });
    if (params.offlineMode) {
        controller.addToCacheList(precacheManifest);
        if (params.debug) {
            console.log('[Docusaurus-PWA][SW]: addToCacheList', { precacheManifest });
        }
    }
    await runSWCustomCode(params);
    self.addEventListener('install', (event) => {
        if (params.debug) {
            console.log('[Docusaurus-PWA][SW]: install event', { event });
        }
        event.waitUntil(controller.install(event));
    });
    self.addEventListener('activate', (event) => {
        if (params.debug) {
            console.log('[Docusaurus-PWA][SW]: activate event', { event });
        }
        event.waitUntil(controller.activate(event));
    });
    self.addEventListener('fetch', async (event) => {
        if (params.offlineMode) {
            const requestURL = event.request.url;
            const possibleURLs = getPossibleURLs(requestURL);
            for (const possibleURL of possibleURLs) {
                const cacheKey = controller.getCacheKeyForURL(possibleURL);
                if (cacheKey) {
                    const cachedResponse = caches.match(cacheKey);
                    if (params.debug) {
                        console.log('[Docusaurus-PWA][SW]: serving cached asset', {
                            requestURL,
                            possibleURL,
                            possibleURLs,
                            cacheKey,
                            cachedResponse,
                        });
                    }
                    event.respondWith(cachedResponse);
                    break;
                }
            }
        }
    });
    self.addEventListener('message', async (event) => {
        if (params.debug) {
            console.log('[Docusaurus-PWA][SW]: message event', { event });
        }
        const type = event.data?.type;
        if (type === 'SKIP_WAITING') {
            // lib def bug, see https://github.com/microsoft/TypeScript/issues/14877
            self.skipWaiting();
        }
    });
})();

})();

})()
;
//# sourceMappingURL=sw.js.map