import type { CSS3DObject } from './CSS3DRenderer';
import type { User } from './types';
import { randomNatural } from 'mixte';

const numberMatrix = [
  // 0
  [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2], [0, 3], [2, 3], [0, 4], [1, 4], [2, 4]],
  // 1
  [[1, 0], [0, 1], [1, 1], [1, 2], [1, 3], [0, 4], [1, 4], [2, 4]],
  // 2
  [[0, 0], [1, 0], [2, 0], [2, 1], [0, 2], [1, 2], [2, 2], [0, 3], [0, 4], [1, 4], [2, 4]],
  // 3
  [[0, 0], [1, 0], [2, 0], [2, 1], [0, 2], [1, 2], [2, 2], [2, 3], [0, 4], [1, 4], [2, 4]],
  // 4
  [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2], [2, 3], [2, 4]],
  // 5
  [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [2, 2], [2, 3], [0, 4], [1, 4], [2, 4]],
  // 6
  [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 2], [2, 2], [0, 3], [2, 3], [0, 4], [1, 4], [2, 4]],
  // 7
  [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],
  // 8
  [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2], [0, 3], [2, 3], [0, 4], [1, 4], [2, 4]],
  // 9
  [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2], [2, 3], [0, 4], [1, 4], [2, 4]],
] as const;

/**
 * 根据年份生成特殊高亮单元格
 * @param year 年份
 */
export function createHighlight(year = `${new Date().getFullYear()}`) {
  const highlight: string[] = [];
  const step = 4;
  const yoffset = 1;
  let xoffset = 1;

  year.split('').forEach((k) => {
    highlight.push(
      ...numberMatrix[k as unknown as number].map((item) => {
        return `${item[0] + xoffset}-${item[1] + yoffset}`;
      }),
    );
    xoffset += step;
  });

  return highlight;
}

/**
 * 创建元素
 */
export function createElement(className?: string, html?: string) {
  const div = document.createElement('div');
  div.className = className ?? '';
  div.innerHTML = html ?? '';
  return div;
}

/**
 * 生成卡片列表的用户分配
 *  - 按照用户列表顺序循环分配
 *  - 用户列表为空时全部为 undefined
 */
export function createCardUsers(users: User[], count: number): (User | undefined)[] {
  return Array.from(
    { length: count },
    (_, index) => users.length ? users[index % users.length] : undefined,
  );
}

/**
 * 创建卡片
 */
export function createCard(user: User | undefined, isBold: boolean, id: string | number, showTable: boolean) {
  const el = createElement();
  el.id = `card-${id}`;
  el.className = 'mixte-lottery-card';
  el.style.backgroundColor = `rgba(var(--mixte-lottery-primary-rgb), ${randomNatural(25, 95) / 100})`;

  if (isBold) {
    el.classList.add('lightitem');
    if (showTable) {
      el.classList.add('highlight');
    }
  }

  el.appendChild(
    createElement('name', user?.name),
  );

  user?.jobNumber && el.appendChild(
    createElement('details', `${user.jobNumber}`),
  );

  return el;
}

/**
 * 修改指定卡片
 */
export function updateCard(card: CSS3DObject, user: User) {
  const el = card.element;
  const newEl = createCard(user, true, 1, false);

  el.innerHTML = newEl.innerHTML;
}

/**
 * 更新指定卡片背景
 */
export function updateCardBg(card: CSS3DObject) {
  card.element.style.backgroundColor = `rgba(var(--mixte-lottery-primary-rgb), ${randomNatural(25, 95) / 100})`;
}

/**
 * 补全选中的卡片索引列表
 *  - 数量超出时, 按现有顺序裁剪
 *  - 数量不足时, 从全部卡片中随机补足不重复的索引
 *  - 数量超过候选总数时, 最多返回候选总数个, 保证函数一定能结束
 */
export function ensureSelectedCardsIndex(selectedIndexes: number[], count: number, total: number): number[] {
  // 候选总数为 0 时没有可选的索引
  if (total <= 0) return [];

  // 只保留合法且不重复的索引, 越界 / 重复的残留索引在此被清理
  const indexes = [...new Set(selectedIndexes)]
    .filter(index => index >= 0 && index < total)
    .slice(0, count);

  // 从尚未被选中的索引中补足, 避免用随机重试的方式等待小概率命中
  const picked = new Set(indexes);
  const available: number[] = [];
  for (let index = 0; index < total; index++) {
    if (!picked.has(index)) available.push(index);
  }

  const targetLength = Math.min(count, total);

  while (indexes.length < targetLength && available.length) {
    const randomIndex = randomNatural(0, available.length - 1);
    indexes.push(available[randomIndex]);
    available.splice(randomIndex, 1);
  }

  return indexes;
}

/**
 * 移除所有的高亮单元格
 */
export function removeHighlight(cards: CSS3DObject[]) {
  cards.forEach((card) => {
    const classList = card.element.classList;

    classList.remove('highlight');
    classList.remove('prize');
  });
}

/**
 * 添加高亮单元格
 */
export function addHighlight(cards: CSS3DObject[]) {
  cards.forEach((card) => {
    const el = card.element;

    if (el.classList.contains('lightitem')) {
      el.classList.add('highlight');
    }
  });
}
