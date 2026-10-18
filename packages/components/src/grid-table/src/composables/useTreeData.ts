import { watchDeep } from '@mixte/use';
import { createInjectionState } from '@vueuse/core';
import { createTreeMate } from 'treemate';
import { computed, readonly, ref, watch } from 'vue';
import { isSameKeySet } from '../utils';
import { useShared } from './useShared';

export const [
  useTreeDataStore,
  useTreeData,
] = createInjectionState(() => {
  const { props, rowKey, childrenKey, expandedRowKeys } = useShared()!;

  const treeMate = computed(() => {
    return createTreeMate<Record<string, any>>(props.data ?? [], {
      ignoreEmptyChildren: true,
      getKey: row => row[rowKey.value],
      getChildren: row => row[childrenKey.value as string],
      getIsGroup: () => false,
    });
  });

  /** 所有可展开的行主键列表 */
  const allExpandableRowKeys = computed(() => treeMate.value.getNonLeafKeys() as string[]);
  /** 所有可展开的行主键集合 */
  const allExpandableRowKeySet = computed(() => new Set(allExpandableRowKeys.value));
  /** 是否存在可展开的行 */
  const hasExpandableRows = computed(() => allExpandableRowKeys.value.length > 0);

  /**
   * 是否已经见过可展开的行
   *  - 数据可能是异步载入的, 首次有数据之前无法判断某个 key 是否合法
   *  - 只有「曾经见过可展开的行」之后的空集合, 才说明数据确实被清空, 此时才应剔除 key
   *  - 必须在播种 `expandedRowKeySet` 之前声明: `normalizeRowKeys` 会读取它
   */
  const hasSeenExpandableRows = ref(allExpandableRowKeys.value.length > 0);

  watch(allExpandableRowKeys, (keys) => {
    if (keys.length) hasSeenExpandableRows.value = true;
  });

  /**
   * 展开的行主键集合
   *  - 显示以集合为准
   *  - 对外模型是 v-model 契约, 父组件 prop 更新前读取到的可能是旧值, 因此显示不能直接依赖它
   *  - 初始值同样需要规范化, 避免脏 key 在后续操作中被带入集合与模型
   */
  const expandedRowKeySet = ref(new Set<string>(normalizeRowKeys(expandedRowKeys.value)));

  /** 应用展开集合 ( 不触碰对外模型 ) */
  function applyExpandedRowKeySet(keys: Set<string> | string[]) {
    expandedRowKeySet.value = new Set(keys);
  }

  /**
   * 同步集合与对外模型
   *  - 内部修改的统一入口, 会 emit 通知父组件
   *  - 内容一致时不重复更新, 避免无意义的重渲染与 emit
   *  - 例外: 模型 → 集合方向由下方 watchDeep 直接维护集合
   */
  function syncExpandedRowKeys(keys: Set<string> | string[]) {
    const keySet = new Set(keys);

    if (isSameKeySet(keySet, expandedRowKeySet.value)) return;

    applyExpandedRowKeySet(keySet);
    expandedRowKeys.value = [...keySet];
  }

  /**
   * 规范化展开的行主键列表
   *  - 幂等 ( Set 去重保插入顺序, 与 isSameRowKeys 保序比较配合, 回写不会造成循环 )
   *  - 尚未见过可展开的行时只做去重: 此时的空集合无法区分「数据还没来」与「数据被清空」,
   *    直接过滤会把异步场景下用户的初始意图整体丢弃
   */
  function normalizeRowKeys(keys: string[]): string[] {
    const dedupedKeys = [...new Set(keys)];

    if (!hasSeenExpandableRows.value) return dedupedKeys;

    const expandable = allExpandableRowKeySet.value;
    return dedupedKeys.filter(key => expandable.has(key));
  }

  /** 判断两个 keys 列表是否一致 ( 保序, 需与 normalizeRowKeys 的保序去重配合 ) */
  function isSameRowKeys(a: string[], b: string[]): boolean {
    if (a.length !== b.length) return false;
    return a.every((key, index) => key === b[index]);
  }

  // 父组件更新时同步集合, 规范化后按需回写模型 ( 回写幂等, 不会造成循环 )
  watchDeep(expandedRowKeys, (newKeys: string[]) => {
    const normalizedKeys = normalizeRowKeys(newKeys);

    if (!isSameRowKeys([...expandedRowKeySet.value], normalizedKeys)) {
      applyExpandedRowKeySet(normalizedKeys);
    }

    if (!isSameRowKeys(newKeys, normalizedKeys)) {
      expandedRowKeys.value = normalizedKeys;
    }
  });

  // 数据变化时对齐集合
  //  - 已经见过可展开的行之后, 数据被裁剪 / 清空时把失效的 key 从集合与模型一并剔除
  //  - 数据到位前播种的 key 在数据到位后才变得合法, 此时需要把它们补进集合, 否则行永远展开不了
  watch(allExpandableRowKeys, (expandableKeys) => {
    const expandable = new Set(expandableKeys);

    // 候选来源是「集合 ∪ 模型」:
    //  - 集合可能保留了数据未到位时无法生效的 key ( 异步载入场景 )
    //  - 模型在父组件回传前可能是旧值, 只以它为准会漏掉集合里仍然有效的 key
    const candidateKeys = [...new Set([...expandedRowKeySet.value, ...expandedRowKeys.value])];
    const normalizedKeys = hasSeenExpandableRows.value
      ? candidateKeys.filter(key => expandable.has(key))
      : candidateKeys;

    // 统一走 syncExpandedRowKeys, 它负责「内容一致则不写」以及回写模型
    syncExpandedRowKeys(normalizedKeys);
  });

  /**
   * 更新行展开状态
   * @private
   */
  function updateExpanded(key: string) {
    // 不可展开的行不处理, 避免将非树形数据的 key 写入集合与模型
    if (!allExpandableRowKeySet.value.has(key)) return;

    const keySet = new Set(expandedRowKeySet.value);

    if (keySet.has(key)) keySet.delete(key);
    else keySet.add(key);

    syncExpandedRowKeys(keySet);
  }

  const displayedData = computed(() => {
    // 渲染时再用当前数据里仍然可展开的 key 求交集:
    //  - 数据未载入 / 被替换后, 集合里可能还留着与当前数据不匹配的 key, 不能直接交给 treeMate
    //  - 这样即使规范化因数据未到位而放行, 也不会渲染出错误展开状态
    const expandable = allExpandableRowKeySet.value;
    const keys = [...expandedRowKeySet.value].filter(key => expandable.has(key));

    return treeMate.value.getFlattenedNodes(keys);
  });

  /** 展开所有行 */
  function expandAllRows() {
    syncExpandedRowKeys(allExpandableRowKeys.value);
  }
  /** 折叠所有行 */
  function collapseAllRows() {
    syncExpandedRowKeys([]);
  }

  /** 展开指定行 */
  function expandRows(keys: string[]) {
    if (!keys.length) return;

    const keySet = new Set(expandedRowKeySet.value);

    keys.forEach((key) => {
      if (allExpandableRowKeySet.value.has(key)) keySet.add(key);
    });

    syncExpandedRowKeys(keySet);
  }
  /** 折叠指定行 */
  function collapseRows(keys: string[]) {
    if (!keys.length) return;

    const keySet = new Set(expandedRowKeySet.value);

    keys.forEach((key) => {
      keySet.delete(key);
    });

    syncExpandedRowKeys(keySet);
  }

  return {
    hasExpandableRows,
    expandedRowKeySet: readonly(expandedRowKeySet),
    displayedData,
    updateExpanded,

    expandAllRows,
    expandRows,
    collapseAllRows,
    collapseRows,
  };
});
