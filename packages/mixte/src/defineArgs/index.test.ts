import { defineArgs } from 'mixte';

describe('defineArgs', () => {
  it('提前定义方法的参数', () => {
    let args: number[] = [];

    const add = (a: number, b: number) => {
      args = [a, b];
      return a + b;
    };

    // 键为参数位置: 钉住第 0 位时, 用户参数从第 1 位开始填
    const next = defineArgs(add, { 0: 1 });
    // 钉住第 1 位时, 用户参数填第 0 位
    const next2 = defineArgs(add, { 1: 1 });

    expect(next(0)).toBe(1);
    expect(args).toStrictEqual([1, 0]);
    expect(next(1)).toBe(2);
    expect(args).toStrictEqual([1, 1]);
    expect(next(2)).toBe(3);
    expect(args).toStrictEqual([1, 2]);

    expect(next2(0)).toBe(1);
    expect(args).toStrictEqual([0, 1]);
    expect(next2(1)).toBe(2);
    expect(args).toStrictEqual([1, 1]);
    expect(next2(2)).toBe(3);
    expect(args).toStrictEqual([2, 1]);
  });

  it('提前定义方法的多个参数', () => {
    let args: any[] = [];

    const record = (a: any, b: any, c: any, d: any, e: any) => {
      args = [a, b, c, d, e];
    };

    const next = defineArgs(record, {
      1: 333,
      3: 666,
    });

    next(1, 2, 3);
    expect(args).toStrictEqual([1, 333, 2, 666, 3]);
  });

  it('定义参数值时, 可以传入方法, 取值时, 会执行方法获取实时的值', () => {
    let index = 1;
    let args: number[] = [];

    const add = (a: number, b: number) => {
      args = [a, b];
      return a + b;
    };

    const next = defineArgs(add, {
      1: () => index++,
    });

    expect(next(0)).toBe(1);
    expect(args).toStrictEqual([0, 1]);

    expect(next(1)).toBe(3);
    expect(args).toStrictEqual([1, 2]);

    expect(next(2)).toBe(5);
    expect(args).toStrictEqual([2, 3]);
  });

  it('定义了指定位置的参数值, 如果前面的参数值没有传入, 那么会为 undefined', () => {
    let args: any[] = [];

    const record = (a: any, b: any, c: any, d: any) => {
      args = [a, b, c, d];
    };

    const wrapRecord = defineArgs(record, {
      2: 666,
    });

    wrapRecord(1);
    expect(args).toStrictEqual([1, undefined, 666, undefined]);
  });

  it('确保不会传入多余的参数', () => {
    let args: any[] = [];

    const record = (...userArgs: any[]) => {
      args = userArgs;
    };

    const wrapRecord = defineArgs(record, {
      2: 666,
    });

    wrapRecord();
    expect(args).toStrictEqual([undefined, undefined, 666]);

    wrapRecord(1);
    expect(args).toStrictEqual([1, undefined, 666]);

    wrapRecord(1, 2);
    expect(args).toStrictEqual([1, 2, 666]);

    wrapRecord(1, 2, 3);
    expect(args).toStrictEqual([1, 2, 666, 3]);
  });

  it('定义的位置就是最终的参数位置, 用户参数按顺序填入剩余位置', () => {
    let args: any[] = [];

    const record = (...userArgs: any[]) => {
      args = userArgs;
    };

    // 钉住第 0 位, 用户参数应从第 1 位开始填
    const pinnedFirst = defineArgs(record, { 0: 1000 });
    pinnedFirst(() => {});
    expect(args.length).toBe(2);
    expect(args[0]).toBe(1000);
    expect(args[1]).toBeTypeOf('function');

    // 钉住第 1 位, 用户参数填充第 0 位与第 2 位
    const pinnedSecond = defineArgs(record, { 1: 1000 });
    pinnedSecond('a', 'b');
    expect(args).toStrictEqual(['a', 1000, 'b']);
  });

  it('文档示例: 为 setTimeout 定义延迟时间后, 回调能正常执行', async () => {
    // setTimeout 的回调在第 0 位, 延迟时间在第 1 位
    const timeout = defineArgs(setTimeout, { 1: 0 });

    // 钉住第 1 位后, 用户传入的回调应落在第 0 位并能正常执行
    await expect(new Promise<void>((resolve) => {
      timeout(resolve);
    })).resolves.toBeUndefined();
  });
});
