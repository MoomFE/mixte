import { isCitizenID, isCitizenIDReg } from '@mixte/validator';

describe('isCitizenID', () => {
  it('isCitizenID', () => {
    expect(isCitizenID('360602199901239990')).toBe(true);
    expect(isCitizenID('360602199901239991')).toBe(false);
    expect(isCitizenID('36060219990123999X')).toBe(false);
    expect(isCitizenID('360609999999999999')).toBe(false);
    expect(isCitizenID('36060999999999999x')).toBe(false);
    expect(isCitizenID('36060999999999999X')).toBe(false);
  });

  it('isCitizenID: 年份测试', () => {
    expect(isCitizenID('360602179901239999')).toBe(false);
    expect(isCitizenID('360602189901239991')).toBe(true);
    expect(isCitizenID('360602199901239990')).toBe(true);
    expect(isCitizenID('360602209901239997')).toBe(true);
    expect(isCitizenID('360602219901239999')).toBe(false);
  });

  it('isCitizenIDReg', () => {
    expect(isCitizenIDReg.test('360602199901239999')).toBe(true);
    expect(isCitizenIDReg.test('36060219990123999x')).toBe(true);
    expect(isCitizenIDReg.test('36060219990123999X')).toBe(true);
    expect(isCitizenIDReg.test('360609999999999999')).toBe(false);
    expect(isCitizenIDReg.test('36060999999999999x')).toBe(false);
    expect(isCitizenIDReg.test('36060999999999999X')).toBe(false);
  });

  it('isCitizenIDReg: 年份测试', () => {
    expect(isCitizenIDReg.test('360602179901239999')).toBe(false);
    expect(isCitizenIDReg.test('360602189901239999')).toBe(true);
    expect(isCitizenIDReg.test('360602199901239999')).toBe(true);
    expect(isCitizenIDReg.test('360602209901239999')).toBe(true);
    expect(isCitizenIDReg.test('360602219901239999')).toBe(false);
  });

  it('isCitizenID: 校验位计算 ( ISO 7064:1983 MOD 11-2 )', () => {
    // 前 17 位 36060219990123999 的校验位为 '0', 只有这一位是正确的
    expect(isCitizenID('360602199901239990')).toBe(true);
    expect(isCitizenID('360602199901239991')).toBe(false);
    expect(isCitizenID('360602199901239998')).toBe(false);
    expect(isCitizenID('36060219990123999X')).toBe(false);

    // 换一个前 17 位, 校验位随之改变 ( 36060219990124001 的校验位为 '9' )
    expect(isCitizenID('360602199901240019')).toBe(true);
    expect(isCitizenID('360602199901240010')).toBe(false);
  });

  it('isCitizenID: 出生日期合法性', () => {
    // 2 月没有 31 日 ( 校验位是对的, 只有日期非法, 用于隔离日期校验 )
    expect(isCitizenID('360602199902319992')).toBe(false);
    // 4 月没有 31 日
    expect(isCitizenID('360602199904319995')).toBe(false);
    // 平年 2 月没有 29 日
    expect(isCitizenID('360602199902299992')).toBe(false);
    // 闰年 2 月 29 日存在 ( 校验位正确 )
    expect(isCitizenID('360602200002299995')).toBe(true);
  });
});
