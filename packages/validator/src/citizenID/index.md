---
outline: [2,3]
---

判断字符串是否是 18 位身份证号码

`isCitizenID` 会校验格式、出生日期合法性与校验位 ( ISO 7064:1983 MOD 11-2 );
如果只需要校验格式, 请使用 `isCitizenIDReg`。

### 示例

```ts twoslash
import { isCitizenID } from '@mixte/validator';

isCitizenID('360602199901239990'); // -> true
isCitizenID('360602199901239991'); // -> false, 校验位错误
isCitizenID('360602199902319992'); // -> false, 2 月没有 31 日
isCitizenID('360609999999999999'); // -> false, 格式错误
```
