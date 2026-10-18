/**
 * 判断字符串是否是 18 位身份证号码的正则
 *  - 只校验格式, 不校验校验位与出生日期, 需要完整校验请使用 `isCitizenID`
 *
 * @see https://mixte.moomfe.com/mixte/validator/citizenID
 * @see https://github.com/any86/any-rule
 * @example
 *
 * isCitizenIDReg.test('360602199901239999'); // -> true
 * isCitizenIDReg.test('36060219990123999x'); // -> true
 * isCitizenIDReg.test('36060219990123999X'); // -> true
 * isCitizenIDReg.test('360609999999999999'); // -> false
 */
export const isCitizenIDReg = /^[1-9]\d{5}(?:18|19|20)\d{2}(?:0[1-9]|10|11|12)(?:0[1-9]|[12]\d|30|31)\d{3}[\dX]$/i;

/** 加权因子 ( ISO 7064:1983 MOD 11-2 ) */
const WEIGHTS = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
/** 余数对应的校验码 */
const CHECK_CODES = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

/**
 * 校验出生日期是否真实存在 ( 排除 2 月 31 日、平年 2 月 29 日等 )
 */
function isValidBirthday(year: number, month: number, day: number): boolean {
  if (month < 1 || month > 12) return false;
  if (day < 1) return false;

  // 用 Date 做一次回读, 日期溢出 ( 如 2 月 31 日 ) 时会被规范化成下一个月, 与输入不一致
  const date = new Date(year, month - 1, day);

  return date.getFullYear() === year
    && date.getMonth() === month - 1
    && date.getDate() === day;
}

/**
 * 判断字符串是否是 18 位身份证号码
 *  - 校验格式、出生日期合法性与校验位
 *
 * @see https://mixte.moomfe.com/mixte/validator/citizenID
 * @param value 需要判断的参数
 * @example
 *
 * isCitizenID('360602199901239990'); // -> true
 * isCitizenID('360602199901239991'); // -> false
 * isCitizenID('360602199902319992'); // -> false, 2 月没有 31 日
 * isCitizenID('360609999999999999'); // -> false
 */
export function isCitizenID(value: string): boolean {
  if (!isCitizenIDReg.test(value)) return false;

  const year = Number(value.slice(6, 10));
  const month = Number(value.slice(10, 12));
  const day = Number(value.slice(12, 14));

  if (!isValidBirthday(year, month, day)) return false;

  // 计算校验位
  let sum = 0;
  for (let index = 0; index < 17; index++)
    sum += Number(value[index]) * WEIGHTS[index];

  return CHECK_CODES[sum % 11] === value[17].toUpperCase();
}
