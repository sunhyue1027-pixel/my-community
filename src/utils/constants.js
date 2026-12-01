/**
 * 카테고리 목록 (DB category 값 ↔ 화면 표시)
 */
export const CATEGORIES = [
  { value: 'workout', label: '근력운동', icon: '🏋️', color: '#2D4A80' },
  { value: 'cardio', label: '유산소', icon: '🏃', color: '#C2410C' },
  { value: 'diet', label: '식단', icon: '🥗', color: '#15803D' },
  { value: 'body', label: '체중·인바디', icon: '⚖️', color: '#6D28D9' },
  { value: 'condition', label: '컨디션', icon: '💪', color: '#BE185D' },
  { value: 'free', label: '자유', icon: '💬', color: '#64748B' },
];

/**
 * 카테고리 값으로 카테고리 정보 찾기
 * @param {string} value - 카테고리 값
 * @returns {object} 카테고리 정보 (없으면 '자유')
 */
export function getCategory(value) {
  return CATEGORIES.find((c) => c.value === value) ?? CATEGORIES[CATEGORIES.length - 1];
}

/**
 * 오늘의 컨디션 목록 (DB mood 값은 그대로 두고 표시만 컨디션으로)
 */
export const MOODS = [
  { value: 'great', label: '최상', icon: '🔥' },
  { value: 'good', label: '좋음', icon: '💪' },
  { value: 'calm', label: '보통', icon: '🙂' },
  { value: 'tired', label: '피곤', icon: '😪' },
  { value: 'sad', label: '회복 필요', icon: '🤕' },
];

/**
 * 컨디션 값으로 컨디션 정보 찾기
 * @param {string} value - 기분 값
 * @returns {object|undefined} 컨디션 정보
 */
export function getMood(value) {
  return MOODS.find((m) => m.value === value);
}

/**
 * 게시물 정렬 옵션
 */
export const SORT_OPTIONS = [
  { value: 'latest', label: '최신순' },
  { value: 'oldest', label: '오래된순' },
  { value: 'comments', label: '댓글많은순' },
  { value: 'schedule', label: '날짜 가까운순' },
];
