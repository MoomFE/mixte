import type { MaybeRefOrGetter, Ref } from 'vue';
import { useRequestReactive, wheneverEffectScopeImmediate } from '@mixte/use';
import { isFunction, isPlainObject } from 'mixte';
import { computed, toValue, watch } from 'vue';

// #region OptionsApiRequest
export type OptionsApiRequest<T> = (...args: any[]) => Promise<
  T[] |
  {
    data: T[] |
      {
        data: T[];
      };
  }
>;
// #endregion OptionsApiRequest
// #region OptionsApiConfig
export interface OptionsApiConfig<T> {
  /** 请求选项数据源的方法 */
  api?: OptionsApiRequest<T>;
  /**
   * 请求参数
   *  - 会传入 `api` 方法
   *  - 支持传入一个函数, 返回一个对象
   *  - 当请求参数发生变化时, 会重新发起请求
   */
  params?: MaybeRefOrGetter<Record<string, any> | undefined>;
  /**
   * 是否立即发起请求
   * @default true
   */
  immediate?: boolean;
}
// #endregion OptionsApiConfig
// #region OptionsApi
export type OptionsApi<T> = OptionsApiRequest<T> | OptionsApiConfig<T>;
// #endregion OptionsApi

/**
 * 从不同结构的响应中提取数据数组
 */
function extractData<T>(res: any): T[] | undefined {
  if (Array.isArray(res)) return res;

  if (isPlainObject(res)) {
    if (Array.isArray(res.data)) return res.data;

    if (isPlainObject(res.data) && Array.isArray(res.data.data)) {
      return res.data.data;
    }
  }
}

/**
 * 生成请求参数的稳定签名
 *  - 键按字典序排序, 避免仅键顺序不同也被判定为参数变化
 *  - 用于判断「参数是否真的变了」, 不参与实际请求
 */
function getParamsSignature(params: unknown): string {
  if (Array.isArray(params)) return `[${params.map(getParamsSignature).join(',')}]`;

  if (isPlainObject(params)) {
    const entries = Object.keys(params)
      .sort()
      .map(key => `${JSON.stringify(key)}:${getParamsSignature((params as Record<string, unknown>)[key])}`);

    return `{${entries.join(',')}}`;
  }

  return JSON.stringify(params) ?? 'undefined';
}

interface UseOptionsApiOptions {
  /** 请求参数 */
  params?: MaybeRefOrGetter<Record<string, any> | undefined>;
}

export function useOptionsApi<T>(
  optionsApi: Ref<OptionsApi<T> | undefined>,
  options?: UseOptionsApiOptions,
) {
  const propApi = computed(() => isFunction(optionsApi.value) ? optionsApi.value : optionsApi.value?.api);
  const propImmediate = computed(() => isFunction(optionsApi.value) ? true : (optionsApi.value?.immediate ?? true));
  const propParams = computed(() => isFunction(optionsApi.value) ? undefined : toValue(optionsApi.value?.params));

  const optionParams = computed(() => toValue(options?.params));

  const params = computed(() => Array.isArray(propParams.value) ? propParams.value : { ...propParams.value, ...optionParams.value });

  const api = useRequestReactive<T[] | undefined>(async () => {
    return extractData<T>(await propApi.value?.(params.value));
  });

  const loading = computed(() => propApi.value && api.isLoading);

  // 请求只在 effect 作用域内统一触发:
  //  - 数据源 ( propApi ) 变化时作用域重建, immediate 的 watch 会立即发起请求
  //  - 请求参数变化时同样触发
  // 这样「何时发请求」只有一条规则, 不会出现首次请求在 setup 里命令式发出、后续请求走另一条路径的分裂
  wheneverEffectScopeImmediate(propApi, () => {
    watch(
      () => getParamsSignature(params.value),
      () => {
        // 请求失败时的状态与错误会记录在 api 上, 这里忽略返回 Promise 的 rejection, 避免产生未处理的 rejection
        api.execute().catch(() => {});
      },
      {
        immediate: !!propImmediate.value,
      },
    );
  });

  return {
    propApi,

    api,
    loading,
  };
}
