import type { LotteryInstance } from '@mixte/snippets/lottery';
import { Lottery, LotteryConfigProvider } from '@mixte/snippets/lottery';
import { page } from '@vitest/browser/context';
import { render } from 'vitest-browser-vue';
import '@mixte/snippets/dist/lottery/css/index.scss';

describe('lottery', () => {
  it('在同一个配置组件下重新挂载后, 卡片仍覆盖上下两个半球', async () => {
    const key = ref(0);
    const lottery = ref<LotteryInstance>();
    const { container } = await render({
      render: () => h(LotteryConfigProvider, null, () => h(Lottery, {
        key: key.value,
        ref: lottery,
        users: [],
        style: 'width: 800px; height: 600px',
      })),
    });

    lottery.value!.rotate();
    key.value++;
    await nextTick();
    await lottery.value!.transformToSphere(1);
    await new Promise(requestAnimationFrame);

    const root = container.querySelector('.mixte-lottery')!.getBoundingClientRect();
    const cards = container.querySelectorAll('.mixte-lottery-card');
    const centers = Array.from(cards, (card) => {
      const rect = card.getBoundingClientRect();
      return rect.top + rect.height / 2 - root.top;
    });

    expect(cards).toHaveLength(119);
    expect(Math.min(...centers)).toBeLessThan(root.height / 4);
    expect(Math.max(...centers)).toBeGreaterThan(root.height * 3 / 4);
    expect(lottery.value!.isRotating).toBe(false);

    lottery.value!.rotate();
    expect(lottery.value!.isRotating).toBe(true);
    lottery.value!.stopRotate();
    expect(lottery.value!.isRotating).toBe(false);

    await lottery.value!.select([{ id: '1', name: '中奖用户' }], 1);
    expect(container.querySelector('.prize .name')?.textContent).toBe('中奖用户');
  });

  it('旋转速度保持每秒一圈', async () => {
    const lottery = ref<LotteryInstance>();
    const { container } = await render({
      render: () => h(Lottery, {
        ref: lottery,
        users: [],
        style: 'width: 800px; height: 600px',
      }),
    });

    await lottery.value!.transformToSphere(1);
    await new Promise(requestAnimationFrame);

    const card = container.querySelector('.mixte-lottery-card')!;
    const readTransform = () => Array.from(new DOMMatrix(getComputedStyle(card).transform).toFloat64Array());
    const firstTransform = readTransform();

    lottery.value!.rotate();
    await new Promise(resolve => setTimeout(resolve, 250));
    const secondTransform = readTransform();
    lottery.value!.stopRotate();

    const transformDistance = Math.sqrt(
      firstTransform.reduce((sum, value, index) => sum + (value - secondTransform[index]) ** 2, 0),
    );
    expect(transformDistance).toBeGreaterThan(0.5);
  });

  it('固定侧栏与阵列没有重叠时, 所有卡片都应实际绘制', async () => {
    await page.viewport(1200, 800);
    const lottery = ref<LotteryInstance>();
    const { container } = await render({
      // 页面可滚动时, 固定侧栏会独立合成
      render: () => h('div', { style: 'height: 1000px' }, [
        h('aside', { style: 'position: fixed; inset: 0 auto 0 0; width: 300px; background: #eee; z-index: 25' }),
        h(Lottery, {
          ref: lottery,
          // CI 环境没有中文字体, 中文会渲染为空白, 导致下方的文字像素断言失败
          users: [{ id: '1', name: 'User', jobNumber: '001' }],
          style: 'width: 800px; height: 600px; margin-left: 320px',
        }),
      ]),
    });

    await lottery.value!.transformToTable(1);
    await new Promise(requestAnimationFrame);

    // 只截取组件会排除侧栏, 需要同时截取两者才能复现漏绘
    const rect = container.getBoundingClientRect();
    const image = new Image();
    const { base64 } = await page.screenshot({ element: container, base64: true });
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();

    const ctx = new OffscreenCanvas(rect.width, rect.height).getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(image, 0, 0, rect.width, rect.height);

    // 漏绘时 DOM 位置仍然正确, 检查卡片背景和文字像素
    const cards = container.querySelectorAll('.mixte-lottery-card');
    expect(cards).toHaveLength(119);
    for (const card of cards) {
      const { x, y, width, height } = card.getBoundingClientRect();
      const [red, green] = ctx.getImageData(x + width / 2 - rect.x, y + height * 0.15 - rect.y, 1, 1).data;
      expect(red, card.id).toBeGreaterThan(green);

      for (const child of card.children) {
        const childRect = child.getBoundingClientRect();
        const pixels = ctx.getImageData(
          childRect.x - rect.x,
          childRect.y - rect.y,
          childRect.width,
          Math.max(1, childRect.height),
        ).data;
        expect(Math.max(...pixels.filter((_, index) => index % 4 === 1)), child.className).toBeGreaterThan(green);
      }
    }
  });
});
