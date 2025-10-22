import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const MARGIN = 10;

export const getGridPosition = (index: number) => {
  const col = index % 3; // 3열로 변경
  const row = Math.floor(index / 3); // 3으로 나누기
  const itemWidth = (width - MARGIN * 4) / 3; // 3개 아이템 + 4개 마진

  return {
    x: MARGIN + col * (itemWidth + MARGIN),
    y: MARGIN + row * (itemWidth + MARGIN),
  };
};

export const findNearestGridPosition = (x: number, y: number) => {
  const itemWidth = (width - MARGIN * 4) / 3; // 3열로 변경
  const col = Math.round((x - MARGIN) / (itemWidth + MARGIN));
  const row = Math.round((y - MARGIN) / (itemWidth + MARGIN));

  const clampedCol = Math.max(0, Math.min(2, col)); // 최대 2 (0,1,2)
  const clampedRow = Math.max(0, Math.min(2, row)); // 최대 2 (3행까지)

  return {
    x: MARGIN + clampedCol * (itemWidth + MARGIN),
    y: MARGIN + clampedRow * (itemWidth + MARGIN),
    index: clampedRow * 3 + clampedCol, // 3열 기준으로 인덱스 계산
  };
};

export const COLOR_PALETTE = [
  '#FF5722', // 빨간색
  '#E91E63', // 핑크
  '#9C27B0', // 보라색
  '#673AB7', // 진보라
  '#3F51B5', // 인디고
  '#2196F3', // 파란색
  '#03A9F4', // 하늘색
  '#00BCD4', // 청록색
  '#009688', // 틸
  '#4CAF50', // 초록색
  '#8BC34A', // 연두색
  '#CDDC39', // 라임
  '#FFEB3B', // 노란색
  '#FFC107', // 황색
  '#FF9800', // 주황색
  '#F44336', // 진빨강 (중복 제거하고 다른 색상으로 교체)
  '#795548', // 갈색
  '#9E9E9E', // 회색
  '#607D8B', // 청회색
  '#000000', // 검정
  '#FFFFFF', // 흰색
];

