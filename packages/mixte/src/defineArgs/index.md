---
outline: [2,3]
---

对传入方法进行参数定义, 返回一个新方法

`oArgs` 的键是**最终参数的参数位置**: 被定义的参数会落在该位置, 用户传入的参数按顺序填入其余位置。

### 示例

```ts twoslash
import { defineArgs } from 'mixte';

// setTimeout 的回调在第 0 位, 延迟时间在第 1 位, 因此钉住第 1 位
const timeout = defineArgs(setTimeout, {
  1: 1000,
});

timeout(() => { /* ... */ }); // -> 1000ms 后执行
timeout(() => { /* ... */ }); // -> 1000ms 后执行
```
