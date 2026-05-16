/**
 * Convert string to base64
 * @param {string} fileStr
 * @returns {string}
 */
export const convertBase64ToFile = (fileStr = 'Preview') => Buffer.from(fileStr.toString(), 'base64');

export default {
  convertBase64ToFile,
};
