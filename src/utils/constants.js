/**
 * 카테고리 목록 (DB category 값 ↔ 화면 표시)
 */
export const CATEGORIES = [
  { value: 'workout', label: '근력운동', icon: '🏋️', color: '#2D4A80' },
  { value: 'cardio', label: '유산소', icon: '🏃', color: '#C2410C' },
  { value: 'diet', label: '식단', icon: '🥗', color: '#15803D' },
  { value: 'body', label: '체중·인바디', icon: '⚖️', color: '#6D28D9' },
  { value: 'condition', label: '컨디션', icon: '💪', color: '#BE185D' },
];

/** 목록에 없는 카테고리 값(예전 '자유' 등)을 표시할 때 쓰는 기본값 */
const FALLBACK_CATEGORY = { value: 'etc', label: '기타', icon: '📝', color: '#475569' };

/**
 * 커뮤니티 게시판 카테고리 (트레이너와 소통 + 운동 관련 글)
 */
export const COMMUNITY_CATEGORIES = [
  { value: 'qna', label: '트레이너 Q&A', icon: '🙋', color: '#0F766E' },
  { value: 'tip', label: '운동 팁', icon: '💡', color: '#B45309' },
  { value: 'talk', label: '운동 수다', icon: '🗣️', color: '#4338CA' },
];

const ALL_CATEGORIES = [...CATEGORIES, ...COMMUNITY_CATEGORIES];

/**
 * 커뮤니티 카테고리인지 확인
 * @param {string} value - 카테고리 값
 * @returns {boolean} 커뮤니티 글 여부
 */
export function isCommunityCategory(value) {
  return COMMUNITY_CATEGORIES.some((c) => c.value === value);
}

/**
 * 카테고리 값으로 카테고리 정보 찾기 (기록 + 커뮤니티)
 * @param {string} value - 카테고리 값
 * @returns {object} 카테고리 정보 (없으면 '기타')
 */
export function getCategory(value) {
  return ALL_CATEGORIES.find((c) => c.value === value) ?? FALLBACK_CATEGORY;
}

/**
 * 회원 유형 (users.role)
 */
export const ROLES = [
  { value: 'member', label: '일반 회원', icon: '🙂' },
  { value: 'trainer', label: '헬스 트레이너', icon: '🏅' },
];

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
