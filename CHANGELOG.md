## [Unreleased]
  - 🐞 [mixte] 修复 `onceRun` 包装的函数同步抛错后, 失败的 Promise 被永久缓存导致后续调用不再执行函数的问题
  - 💄 [@mixte/components] 重构 `GridTable` 树形数据展开行状态管理, 补充相关测试
  - 💄 [@mixte/components] 重构 `GridTable` 虚拟列表行高缓存及测量逻辑
  - 💄 [mixte] pickDeep 支持任意深度的路径类型推导
  - 💄 [mixte] 优化 `randomString` 与 `uniqueKey` 的错误提示, 并为 `uniqueKey` 的 key 生成增加重试次数上限
  - 💄 [@mixte/use] 优化 `wheneverEffectScope` 的选项类型, 移除无法生效的 `flush`
  - 🐞 [mixte] 修复 `defineArgs` 中预定义参数的位置语义, 使其落在最终参数下标而非下一个可用位置
  - 🐞 [mixte] 修复 `omit` 处理 `__proto__` 键时可能污染原型链的问题, 并修正 `pick` 会选中原型链上成员的问题
  - 🐞 [@mixte/validator] 修复 `isCitizenID` 只校验格式、未校验出生日期合法性与校验位的问题
  - 🐞 [@mixte/snippets] 修复 lottery 的 `ensureSelectedCardsIndex` 在抽取数量超过候选总数时陷入死循环的问题
  - 🐞 [@mixte/snippets] 修复 lottery 停止旋转时会把角度归零导致画面跳变、且旋转角度固定而非持续旋转的问题
  - 🐞 [mixte] 修复 `deepForEach` 和 `deepSome` 遍历嵌套数组结构时跳过后续兄弟元素的问题
  - 🐞 [mixte] 修复 `get` 和 `set` 可能读取到原型链上的属性及污染原型链的问题
  - 🐞 [mixte] 修复 `deepMerge` 和 `deepClone` 处理 `__proto__` 键时可能污染原型链的问题
  - 🐞 [mixte] 修复 `camelCase` 和 `pascalCase` 未将连续大写转换为正确驼峰命名的问题
  - 🐞 [@mixte/use] 修复 `createNamedSharedComposable` 使用 `__proto__` 等名称时可能污染 `Object.prototype`, 以及被包裹函数抛错后会缓存残缺结果的问题
  - 🐞 [@mixte/use] 修复 `createNamedSharedComposable` 调用 `clear` 后销毁旧作用域会误删同名缓存的问题
  - 🐞 [@mixte/use] 修复 `useFileReader` 在文件被清空后未中断读取及重置状态的问题
  - 🐞 [@mixte/snippets] 修复 `getFastestCDN` 缺少请求超时且在全部请求失败时未中断剩余请求的问题
  - 🐞 [@mixte/snippets] 修复 `toggleThemeViewTransition` 未处理视图过渡被中断时 `ready` 抛出的异常的问题
  - 🐞 [@mixte/mel-components] 修复组件 `MelSelect` 暴露的 `selectRef` 未指向内部 `Select` 组件实例的问题
  - 🐞 [@mixte/mel-components] 修复组件 `MelSelect` 在运行时替换 `optionsApi` 后不会使用新数据源重新请求的问题
  - 🐞 [@mixte/mel-components] 修复组件 `MelSelect` 的请求参数仅键顺序变化时也会重复请求的问题
  - 🐞 [mixte] 修复 `isEmptyObject` 对非对象、`isNumericString` 对其他进制数字字符串的误判, 并修正 `isPlainObject` 对构造函数实例的误判
  - 🐞 [mixte] 修复 `deepFind`、`deepSome`、`deepForEach` 遍历嵌套数组时循环引用会导致栈溢出的问题
  - 🐞 [mixte] 修复 `transformKeys` 和 `pick` 处理 `__proto__` 键时可能污染原型链的问题, 并修正 `deepClone` 克隆后丢失对象原型的问题
  - 🐞 [@mixte/use] 修复 `useRequest` 开启 `immediate` 时请求失败会产生未处理 rejection 的问题
  - 🐞 [@mixte/mel-components] 修复组件 `MelSelect` 的 `optionsApi` 请求失败时产生未处理 rejection 的问题
  - 🐞 [@mixte/components] 修复组件 `GridTable` 使用新对象替换 `columns` 后 `fixed`、`align` 等列配置不生效的问题, 并修复 SSR 环境下渲染字符串宽度列时抛出异常的问题
  - 🐞 [@mixte/components] 修复组件 `GridTable` 在数据异步载入时, 预置的 `expandedRowKeys` 会被丢弃导致行无法展开的问题
  - 🐞 [@mixte/snippets] 修复 lottery 初始化卡片时仅显示一半用户、连续抽取减少人数后报错、空用户列表崩溃及渲染循环未随组件卸载停止的问题
  - 🐞 [@mixte/use] 修复 `wheneverEffectScope` 创建的 effect 作用域在父作用域销毁时未被一起销毁的问题
  - 🐞 [@mixte/snippets] 修复 `toggleThemeViewTransition` 在视图过渡被跳过时 ( TimeoutError / InvalidStateError ) 会抛出异常的问题
  - 🐞 [@mixte/snippets] 修复 `Lottery` 重新挂载后只显示半球及固定侧栏导致部分卡片缺失的问题
  - 🐞 [@mixte/snippets] 修复 `Lottery` 旋转速度异常缓慢的问题
  - ⚠️ 构建由 `rollup` 迁移至 `tsdown`
  - ⚠️ [@mixte/snippets] 删除 `ant-design-x` 与 `tiptap-editor` 模块及相关依赖

## [v3.6.1]
  - 📅 2026-04-17
  - 🐞 [@mixte/components] 修复组件 `GridTable` 的外部容器仅设置 `max-height` 时表格高度不对的问题

## [v3.6.0], [-beta.5][v3.6.0-beta.5], [-beta.4][v3.6.0-beta.4], [-beta.3][v3.6.0-beta.3], [-beta.2][v3.6.0-beta.2], [-beta.1][v3.6.0-beta.1]
  - 📅 2026-04-17
  - 🌟 [mixte] 新增 `isSymbol` 函数
  - 🌟 [mixte] 新增 `pickDeep` 函数, 支持从对象中选择指定的深层属性
  - 🌟 [@mixte/components] 组件 `GridTable` 新增 `fixedRowHeight` 属性以支持在启用虚拟列表时固定行高度
  - 🌟 [@mixte/components] 组件 `GridTable` 新增 `hover` 参数以控制鼠标悬浮时的高亮模式
  - 💄 将 `toValue` 导入库由 `@vueuse/core` 改为 `vue`
  - 💄 [mixte] 优化 `set` 函数, 确保数组赋值时初始化正确的长度, 避免出现 `<empty item>`
  - 💄 [mixte] 优化 `pick` 和 `omit` 函数的 `keys` 类型定义, 更加灵活
  - 💄 [@mixte/components] 组件 `GridTable` 通过 `render` 和插槽渲染单元格时, 添加 `columnIndex` 参数
  - 💄 [@mixte/components] 略微优化组件 `GridTable` 对于树形数据/固定列/虚拟列表/行列合并的性能
  - 🐞 [@mixte/components] 修复组件 `GridTable` 的表头分割线在某些情况下宽度不统一或不显示的问题
  - 🐞 [@mixte/components] 修复组件 `InfiniteScroll` 的 `reset()` 方法重置后每页条数不一致的问题
  - 🐞 [@mixte/snippets] 为 `toggleThemeViewTransition` 的过渡动画添加 `fill` 选项
  - 🐞 [@mixte/snippets] 修复 `toggleThemeViewTransition` 动画取消后临时样式未及时清理的问题

## [v3.5.1]
  - 📅 2025-10-21
  - 🌟 [@mixte/components] 组件 `GridTable` 新增 `headerDivider` 参数以支持控制表头分割线的显示
  - 🌟 [@mixte/components] 组件 `GridTable` 新增 `tableWrapSize` 和 `tableSize` 导出属性
  - 💄 [@mixte/mel-components] 组件 `MelSelect` 新增 `MelSelectOption` 类型导出

## [v3.5.0], [-beta.18][v3.5.0-beta.18], [-beta.17][v3.5.0-beta.17], [-beta.16][v3.5.0-beta.16], [-beta.15][v3.5.0-beta.15], [-beta.14][v3.5.0-beta.14], [-beta.13][v3.5.0-beta.13], [-beta.12][v3.5.0-beta.12], [-beta.11][v3.5.0-beta.11], [-beta.10][v3.5.0-beta.10], [-beta.9][v3.5.0-beta.9], [-beta.8][v3.5.0-beta.8], [-beta.7][v3.5.0-beta.7], [-beta.6][v3.5.0-beta.6], [-beta.5][v3.5.0-beta.5], [-beta.4][v3.5.0-beta.4], [-beta.3][v3.5.0-beta.3], [-beta.2][v3.5.0-beta.2], [-beta.1][v3.5.0-beta.1]
  - 📅 2025-09-22
  - 🌟 [mixte] 新增 `get`, `set` 工具方法
  - 🌟 [@mixte/use] 为 `useRequest`, `useRequestReactive` 新增 `onSuccess` `onError` `onFinally` 配置项
  - 🌟 [@mixte/components] 新增 `GridTable` 组件
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 新增 `options` 导出变量
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 新增 `filterOptionMethod` 参数对数据源选项进行筛选
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 新增 `optionsApi.remoteKey` 参数以支持筛选时使用远程搜索
  - 💄 [@mixte/use] 优化 `useRequest`, `useRequestReactive` 类型定义
  - 💄 [@mixte/mel-components] 组件 `MelSelect` 的 `options` 选项支持 [MaybeRefOrGetter](https://cn.vuejs.org/api/utility-types.html#maybereforgetter) 类型

## [v3.4.1]
  - 📅 2025-05-12
  - 🌟 [mixte] 新增 `deepFind`、`deepSome`、`deepForEach` 函数选项, 支持嵌套数组结构的深度查找
  - 💄 [@mixte/snippets] 优化 `toggleThemeViewTransition` 在主题切换时鼠标样式为 `pointer`

## [v3.4.0], [-beta.10][v3.4.0-beta.10], [-beta.9][v3.4.0-beta.9], [-beta.8][v3.4.0-beta.8], [-beta.7][v3.4.0-beta.7], [-beta.6][v3.4.0-beta.6], [-beta.5][v3.4.0-beta.5], [-beta.4][v3.4.0-beta.4], [-beta.3][v3.4.0-beta.3], [-beta.2][v3.4.0-beta.2], [-beta.1][v3.4.0-beta.1]
  - 📅 2025-05-05
  - 🌟 [@mixte/snippets] 新增 `LowCodeEditor` 相关组件 ( 开发中 )
  - 🌟 [@mixte/snippets] 新增 `Ant Design X` 相关组件 ( 开发中 )
  - 🌟 [mixte] 新增 `pick` 和 `omit` 函数, 支持从对象中选择或排除指定属性
  - 🌟 [mixte] 新增 `deepFind` 函数, 用于在嵌套数据结构中深度查找满足条件的第一个元素
  - 🌟 [mixte] 新增 `deepSome` 函数, 用于在嵌套数据结构中深度检查是否存在满足条件的元素
  - 🌟 [mixte] 新增 `deepForEach` 函数, 用于在嵌套结构数据中深度遍历所有元素, 并为每个元素执行回调函数
  - 🌟 [mixte] 新增 `transformKeys` 函数, 用于转换传入对象的所有键名
  - 🌟 [mixte] 新增 `assertPlainObject` 函数, 用于判断传入参数是否是纯粹的对象, 并进行类型断言
  - 💄 [@mixte/mel-components] 优化组件 `MelSelect` 的 `MelSelectOption` 类型


## [v3.3.0], [-beta.2][v3.3.0-beta.2], [-beta.1][v3.3.0-beta.1]
  - 📅 2025-03-03
  - 🌟 [@mixte/components] 新增 `InfiniteScroll` 组件
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 的 `options` 支持传入 `render` 函数以实现自定义渲染选项
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 支持传入 `options` 插槽以实现自定义渲染选项
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 支持传入 `option-label` 插槽以实现自定义渲染选项内容
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 支持传入 `all-label` 插槽以实现自定义渲染选项内容和标签
  - 💄 [@mixte/mel-components] 组件 `MelSelect` 支持更深层次的数据返回, 更新 `useOptionsApi` 以处理不同结构的响应

## [v3.2.0], [-beta.8][v3.2.0-beta.8], [-beta.7][v3.2.0-beta.7], [-beta.6][v3.2.0-beta.6], [-beta.5][v3.2.0-beta.5], [-beta.4][v3.2.0-beta.4], [-beta.3][v3.2.0-beta.3], [-beta.2][v3.2.0-beta.2], [-beta.1][v3.2.0-beta.1]
  - 📅 2025-02-05
  - 🌟 [@mixte/snippets] 新增 `Tiptap` 编辑器组件 ( 开发中 )
  - 🌟 [@mixte/snippets] 新增 `Lottery` 年会抽奖组件 ( 开发中 )

## [v3.1.0], [-beta.1][v3.1.0-beta.1]
  - 📅 2024-12-22
  - 🌟 [@mixte/mel-components] 组件 `MelSelect` 新增 `optionsApi` 参数
  - 🐞 [@mixte/components] 修复 v3 版本以来 组件 `AutoGrid` 丢失 `AutoGridInstance` 类型导出的问题

## [v3.0.0], [-beta.3][v3.0.0-beta.3], [-beta.2][v3.0.0-beta.2], [-beta.1][v3.0.0-beta.1]
  - 📅 2024-12-05
  - 🌟 新增 `@mixte/mel-components` 组件包
  - 🌟 [@mixte/mel-components] 新增 `MelSelect` 组件
  - 💄 [@mixte/components] 组件 `AutoGrid` 新增 `list` 参数
  - ⚠️ [@mixte/use] 调整 `wheneverEffectScope` 的 `watch` 触发时机为同步触发
  - ⚠️ [@mixte/components] 删除 `ListAutoGrid` 组件, 传递列表数据渲染的功能已合并至 `AutoGrid` 组件中
  - ⚠️ [@mixte/snippets] 删除 `AcroDynamicForm` 组件
  - ⚠️ [@mixte/use], [@mixte/components], [@mixte/snippets] 取消对 Vue 2 的支持


## [../v2](https://mixte-v2.moomfe.com)
  - [更新日志](https://mixte-v2.moomfe.com/changelog)

## [../v1](https://mixte-v1.moomfe.com)
  - [更新日志](https://mixte-v1.moomfe.com/changelog)

<br>
<hr>
<br>

版本规范

1. 主版本号: 破坏性更新和新特性
2. 次版本号: 向下兼容的功能新增、功能更改、功能优化
3. 修订版本号: 向下兼容的问题修正、一般功能优化

beta 版本规范

1. 修复当前版本的 beta 版中的 BUG, 使用 `*` 在结尾标注
2. 在当前版本新增的功能的基础上新增/更改功能, 使用 `*` 在结尾标注
3. 发布正式版本时
  - 整合所有 beta 版更新内容到正式版本中, 删除所有 beta 版的更新内容
  - 删除结尾标注 `*` 的更新内容, Github 的 releases 有记录

<br>
<hr>
<br>

CHANGELOG 图标规范

- 🌟: 功能新增<br>
- 💄: 功能更改、功能优化<br>
- 🐞: 问题修正<br>
- ⚠️: 与上一版本可能不兼容的功能更改<br>
- 📅: 版本发布日期

<br>
<hr>
<br>

[Unreleased]: https://github.com/MoomFE/mixte/compare/v3.6.1...HEAD
[v3.6.1]: https://github.com/MoomFE/mixte/releases/tag/v3.6.1
[v3.6.0]: https://github.com/MoomFE/mixte/releases/tag/v3.6.0
[v3.6.0-beta.5]: https://github.com/MoomFE/mixte/releases/tag/v3.6.0-beta.5
[v3.6.0-beta.4]: https://github.com/MoomFE/mixte/releases/tag/v3.6.0-beta.4
[v3.6.0-beta.3]: https://github.com/MoomFE/mixte/releases/tag/v3.6.0-beta.3
[v3.6.0-beta.2]: https://github.com/MoomFE/mixte/releases/tag/v3.6.0-beta.2
[v3.6.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.6.0-beta.1
[v3.5.1]: https://github.com/MoomFE/mixte/releases/tag/v3.5.1
[v3.5.0]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0
[v3.5.0-beta.18]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.18
[v3.5.0-beta.17]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.17
[v3.5.0-beta.16]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.16
[v3.5.0-beta.15]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.15
[v3.5.0-beta.14]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.14
[v3.5.0-beta.13]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.13
[v3.5.0-beta.12]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.12
[v3.5.0-beta.11]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.11
[v3.5.0-beta.10]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.10
[v3.5.0-beta.9]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.9
[v3.5.0-beta.8]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.8
[v3.5.0-beta.7]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.7
[v3.5.0-beta.6]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.6
[v3.5.0-beta.5]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.5
[v3.5.0-beta.4]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.4
[v3.5.0-beta.3]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.3
[v3.5.0-beta.2]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.2
[v3.5.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.5.0-beta.1
[v3.4.1]: https://github.com/MoomFE/mixte/releases/tag/v3.4.1
[v3.4.0]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0
[v3.4.0-beta.10]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.10
[v3.4.0-beta.9]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.9
[v3.4.0-beta.8]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.8
[v3.4.0-beta.7]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.7
[v3.4.0-beta.6]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.6
[v3.4.0-beta.5]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.5
[v3.4.0-beta.4]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.4
[v3.4.0-beta.3]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.3
[v3.4.0-beta.2]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.2
[v3.4.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.4.0-beta.1
[v3.3.0]: https://github.com/MoomFE/mixte/releases/tag/v3.3.0
[v3.3.0-beta.2]: https://github.com/MoomFE/mixte/releases/tag/v3.3.0-beta.2
[v3.3.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.3.0-beta.1
[v3.2.0]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0
[v3.2.0-beta.8]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.8
[v3.2.0-beta.7]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.7
[v3.2.0-beta.6]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.6
[v3.2.0-beta.5]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.5
[v3.2.0-beta.4]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.4
[v3.2.0-beta.3]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.3
[v3.2.0-beta.2]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.2
[v3.2.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.2.0-beta.1
[v3.1.0]: https://github.com/MoomFE/mixte/releases/tag/v3.1.0
[v3.1.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.1.0-beta.1
[v3.0.0]: https://github.com/MoomFE/mixte/releases/tag/v3.0.0
[v3.0.0-beta.3]: https://github.com/MoomFE/mixte/releases/tag/v3.0.0-beta.3
[v3.0.0-beta.2]: https://github.com/MoomFE/mixte/releases/tag/v3.0.0-beta.2
[v3.0.0-beta.1]: https://github.com/MoomFE/mixte/releases/tag/v3.0.0-beta.1