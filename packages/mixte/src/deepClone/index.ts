import { isPlainObject } from '../is/index';

function clone<T>(value: T, cache = new WeakMap<object, object>()) {
  const isObject = isPlainObject(value);
  let cloneValue: any = value;

  if (isObject || Array.isArray(value)) {
    if (cache.has(value))
      return cache.get(value);

    // `Object.create` 保留原对象的原型, 避免 null 原型 / 自定义原型对象在克隆后丢失原型
    cache.set(
      value,
      cloneValue = isObject ? Object.create(Object.getPrototypeOf(value)) : [],
    );

    if (isObject) {
      Object.entries(value as object).forEach(([k, v]) => {
        // 忽略 `__proto__` 键, 避免赋值时触发原型 setter 改变克隆对象的原型 ( 原型污染 )
        if (k === '__proto__') return;

        cloneValue[k] = clone(v, cache);
      });
    }
    else {
      for (const iterator of value)
        cloneValue.push(clone(iterator, cache));
    }
  }

  return cloneValue;
}

/**
 * 创建传入值的深拷贝
 *  - 只会深拷贝普通对象和数组, 其他类型的值会直接被继承
 *
 * @see https://mixte.moomfe.com/mixte/deepClone
 * @example
 * const obj = {
 *   a: { b: 2 }
 * };
 *
 * const cloneObj = deepClone(obj);
 *
 * console.log(obj === cloneObj); // -> false
 * console.log(obj.a === cloneObj.a); // -> false
 */
export function deepClone<T>(value: T): T {
  return clone(value);
}
