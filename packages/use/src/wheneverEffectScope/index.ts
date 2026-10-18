import type { EffectScope, WatchCallback, WatchOptions, WatchSource, WatchStopHandle } from 'vue';
import { tryOnScopeDispose } from '@vueuse/core';
import { effectScope, watch } from 'vue';

/**
 * `wheneverEffectScope` 的选项
 *  - 与 `watch` 一致, 但不包含 `flush`
 *  - 作用域必须在 source 变化时同步建立, 否则其中创建的 effect 会晚于同一轮的其他 watcher 就绪
 */
export type WheneverEffectScopeOptions = Omit<WatchOptions, 'flush'>;

/**
 * 监听传入值为 truthy 时, 创建一个 effect 作用域
 *  - 当传入值改变但依旧为 truthy 时, 会停止之前创建的 effect 作用域并创建一个新的 effect 作用域
 *  - 当值变为 falsy 时, 将会停止之前创建的 effect 作用域
 *  - 在父作用域 ( 如组件 ) 中使用时, 父作用域销毁时创建的 effect 作用域会一起销毁
 *
 * @see https://mixte.moomfe.com/mixte/use/wheneverEffectScope#wheneverEffectScope
 * @param source 侦听器的源, 和 watch 一致
 * @param run 当 source 为 truthy 时执行的 effect 作用域
 * @param options 选项, 和 watch 一致
 * @example
 * const source = ref(false);
 * const value = ref(1);
 * const value2 = ref(0);
 *
 * // 当 `source` 为 truthy 时, 执行的 effect 作用域
 * wheneverEffectScope(source, (_value, _oldValue, _onCleanup) => {
 *   // 监听 `value`, 同步值至 `value2`
 *   watch(value, val => value2.value = val, {
 *     immediate: true,
 *   });
 * });
 *
 * // 触发监听
 * source.value = true;
 */
export function wheneverEffectScope<T>(source: WatchSource<T | false | null | undefined>, run: WatchCallback<T>, options?: WheneverEffectScopeOptions): WatchStopHandle {
  let scope: EffectScope | void;

  const dispose = () => {
    scope?.stop();
    scope = undefined;
  };

  // 创建 effect 作用域的回调可能在没有活动父作用域的时机执行 ( 如事件触发时 ), 此时创建的 effectScope 会游离在父作用域之外;
  // 这里在创建时登记清理, 保证父作用域销毁时创建的 effect 作用域会一起销毁
  tryOnScopeDispose(dispose);

  const unWatch = watch(
    source,
    (value, oldValue, onCleanup) => {
      if (value) {
        scope && dispose();
        scope = effectScope();
        scope.run(() => run(value, oldValue, onCleanup));
      }
      else {
        dispose();
      }
    },
    {
      ...options,
      flush: 'sync',
    },
  );

  return () => {
    dispose();
    unWatch();
  };
}

/**
 * immediate 为 true 的 wheneverEffectScope 方法
 *
 * @see https://mixte.moomfe.com/mixte/use/wheneverEffectScope#wheneverEffectScopeImmediate
 * @param source 侦听器的源, 和 watch 一致
 * @param run 当 source 为 truthy 时执行的 effect 作用域
 * @param options 选项, immediate 为 true, 其他和 watch 一致
 * @example
 * const source = ref(true);
 * const value = ref(1);
 * const value2 = ref(0);
 *
 * // immediate 为 true, 会立即触发监听, 执行的 effect 作用域
 * wheneverEffectScopeImmediate(source, (_value, _oldValue, _onCleanup) => {
 *   // 监听 `value`, 同步值至 `value2`
 *   watch(value, val => value2.value = val);
 * });
 */
export function wheneverEffectScopeImmediate<T>(source: WatchSource<T | false | null | undefined>, run: WatchCallback<T>, options?: Omit<WheneverEffectScopeOptions, 'immediate'>) {
  return wheneverEffectScope(source, run, { ...options, immediate: true });
}

/**
 * deep 为 true 的 wheneverEffectScope 方法
 *
 * @see https://mixte.moomfe.com/mixte/use/wheneverEffectScope#wheneverEffectScopeDeep
 * @param source 侦听器的源, 和 watch 一致
 * @param run 当 source 为 truthy 时执行的 effect 作用域
 * @param options 选项, deep 为 true, 其他和 watch 一致
 * @example
 * const source = ref({ a: 1 });
 * const value = ref(1);
 * const value2 = ref(0);
 *
 * // 当 `source` 为 truthy 时或 `source` 内的值发生改变, 执行的 effect 作用域
 * wheneverEffectScopeDeep(source, (_value, _oldValue, _onCleanup) => {
 *   // 监听 `value`, 同步值至 `value2`
 *   watch(value, val => value2.value = val);
 * });
 *
 * // 触发监听
 * source.value.a = 2;
 */
export function wheneverEffectScopeDeep<T>(source: WatchSource<T | false | null | undefined>, run: WatchCallback<T>, options?: Omit<WheneverEffectScopeOptions, 'deep'>) {
  return wheneverEffectScope(source, run, { ...options, deep: true });
}

/**
 * immediate 和 deep 为 true 的 wheneverEffectScope 方法
 *
 * @see https://mixte.moomfe.com/mixte/use/wheneverEffectScope#wheneverEffectScopeImmediateDeep
 * @param source 侦听器的源, 和 watch 一致
 * @param run 当 source 为 truthy 时执行的 effect 作用域
 * @param options 选项, immediate 和 deep 为 true, 其他和 watch 一致
 * @example
 * const source = ref({ a: 1 });
 * const value = ref(1);
 * const value2 = ref(0);
 *
 * // immediate 为 true, 会立即触发监听, 执行的 effect 作用域
 * // deep 为 true, 当 `source` 内的值发生改变, 执行的 effect 作用域
 * wheneverEffectScopeImmediateDeep(source, (_value, _oldValue, _onCleanup) => {
 *   // 监听 `value`, 同步值至 `value2`
 *   watch(value, val => value2.value = val);
 * });
 */
export function wheneverEffectScopeImmediateDeep<T>(source: WatchSource<T | false | null | undefined>, run: WatchCallback<T>, options?: Omit<WheneverEffectScopeOptions, 'immediate' | 'deep'>) {
  return wheneverEffectScope(source, run, { ...options, immediate: true, deep: true });
}
