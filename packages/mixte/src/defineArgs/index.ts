import { isFunction, isNumeric } from '../is/index';

/**
 * 对传入方法进行参数定义, 返回一个新方法
 *
 * @see https://mixte.moomfe.com/mixte/defineArgs
 * @param func 需要进行参数定义的方法
 * @param oArgs 参数定义, 键为最终参数的参数位置
 * @example
 * // 钉住第 1 位参数为 1000, 用户传入的回调落到第 0 位
 * const timeout = defineArgs(setTimeout, {
 *   1: 1000,
 * });
 *
 * timeout(() => { ... }); // -> 1000ms 后执行
 * timeout(() => { ... }); // -> 1000ms 后执行
 */
export function defineArgs<T>(
  func: (...args: any[]) => T,
  oArgs: Record<number, any>,
) {
  // 记录需要预定义的位置, 只在调用时解析一次
  const definedIndexes = Object.keys(oArgs).filter(isNumeric).map(Number);
  const maxDefinedIndex = definedIndexes.length ? Math.max(...definedIndexes) : -1;

  return function (...userArgs: any[]) {
    const args: any[] = [];

    let userArgsIndex = 0;
    let index = 0;

    // 逐位构造: 预定义位置取 oArgs 的值, 其余位置按顺序消费用户参数
    // 循环条件同时覆盖「走完所有预定义位置」与「消费完所有用户参数」两种情况
    while (index <= maxDefinedIndex || userArgsIndex < userArgs.length) {
      if (index in oArgs) {
        const value = oArgs[index];
        args.push(isFunction(value) ? value() : value);
      }
      else {
        args.push(userArgs[userArgsIndex++]);
      }

      index++;
    }

    return func(...args);
  };
}
