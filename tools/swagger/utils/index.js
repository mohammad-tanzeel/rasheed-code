const fs = require('fs');
const dotenv = require('dotenv');

const dotenvFile = fs.readFileSync('.env');
const config = dotenv.parse(dotenvFile);

const getProjectName = () => {
  return config.PROJECT_NAME;
};

const getApiBaseUrl = () => {
    return config.UEP_API_BASE_URL;
  };
const capitalize = (str) => {
  return str[0].toUpperCase() + str.substr(1);
};

const ifExpression = (expression) => (success, fail = () => {}) => {
  if (!success && !fail) {
    return expression();
  }
  return expression() ? success() : fail();
};

const removeDummyWrappers = (obj, list = []) => {
  if (!obj || typeof obj !== 'object') {
    return [obj, list];
  }
  const keys = Object.keys(obj);
  const firstKey = keys[0];
  if (keys.length === 1 && obj[firstKey] && typeof obj[firstKey] === 'object') {
    return removeDummyWrappers(obj[firstKey], [...list, firstKey]);
  }
  return [obj, list];
};

const getKeysConverter = (dict) => {
  function convertRequestKeys(obj) {
    return Object.keys(obj).reduce((acc, key) => {
      const newKey = dict[key] || key;
      const value = obj[key];
      if (Array.isArray(value)) {
        acc[newKey] = value.map(item =>
          convertRequestKeys(item)
        );
      } else if (value instanceof Object) {
        acc[newKey] = convertRequestKeys(value);
      } else {
        acc[newKey] = value;
      }
      return acc;
    }, {});
  }
  return convertRequestKeys;
};

const flipObject = (obj) => {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    acc[value] = key;
    return acc;
  }, {});
};

const getUrlParams = (url) => {
  return url
    .split('/')
    .filter(value => value.length > 0 && value[0] === ':')
    .map(value => value.substr(1));
};

const toSnakeCase = (value) => {
  return value.replace(/([A-Z])+/g, '_$1').toUpperCase();
};
module.exports = {
    getProjectName,
    capitalize,
    ifExpression,
    toSnakeCase,
    removeDummyWrappers,
    getUrlParams,
    flipObject,
    getKeysConverter,
    getApiBaseUrl,
  };