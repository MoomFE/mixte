import { randomString } from '../random/index';

/**
 * uniqueKey 方法默认的 key 生成器
 *  - 返回长度为 18 且首字母不为数字的字符串
 *
 * @see https://mixte.moomfe.com/mixte/uniqueKey#uniqueKeyCustomizer
 * @example
 * uniqueKeyCustomizer(); // -> 'b3Ll5Kw6gQF5ens0H3'
 * uniqueKeyCustomizer(); // -> 'L1U1NsxTIEEKG098pB'
 * uniqueKeyCustomizer(); // -> 'Y8j5JqmvnICB24GUou'
 * uniqueKeyCustomizer(); // -> 'H6TK7p1M9zJ32HOfzE'
 */
export function uniqueKeyCustomizer() {
  return randomString(1, { uppercase: true }) + randomString(17, { uppercase: true, number: true });
}

/** key 生成的最大重试次数, 避免自定义生成器持续碰撞时陷入死循环 */
const MAX_ATTEMPTS = 1000;

/**
 * 为数组中对象的某个字段生成一个唯一的 key
 *  - 可用于为新增的数据生成唯一 key
 *
 * @see https://mixte.moomfe.com/mixte/uniqueKey#uniqueKey
 * @param arr 需要生成唯一 key 的数组
 * @param key 字段名 ( default: 'id' )
 * @param customizer key 生成器 ( default: uniqueKeyCustomizer )
 * @example
 * const arr = [{ id: '1' }, { id: '2' }];
 *
 * arr.push({
 *   id: uniqueKey(arr), // -> 'qCy7oZjp3CcDB6NMQ4'
 * });
 */
export function uniqueKey<T = string>(
  arr: any[],
  key: PropertyKey = 'id',
  customizer: (() => T) = uniqueKeyCustomizer as (() => T),
) {
  if (!Array.isArray(arr)) throw new Error('uniqueKey: 第一个参数必须是数组');

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const value = customizer();

    if (!arr.some(item => item[key] === value))
      return value;
  }

  throw new Error(`uniqueKey: 经过 ${MAX_ATTEMPTS} 次尝试后仍未生成唯一的 key`);
}
