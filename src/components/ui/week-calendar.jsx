import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import { toDateKey } from '../../utils/date-utils';

const WEEK_DAYS = ['일', '월', '화', '수', '목', '금', '토'];

/**
 * 해당 날짜가 속한 주의 일요일 구하기
 * @param {Date} date - 기준 날짜
 * @returns {Date} 그 주 일요일
 */
function getWeekStart(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay());
}

/**
 * WeekCalendar 컴포넌트 - 한 주(일~토)를 보여주는 주간 캘린더
 * 날짜마다 카테고리 색 점과 할 일 개수를 표시한다.
 *
 * Props:
 * @param {object} marks - { 'YYYY-MM-DD': 색상 배열 } 일정 표시 날짜 [Optional, 기본값: {}]
 * @param {object} counts - { 'YYYY-MM-DD': { total, done } } 날짜별 할 일 개수 [Optional, 기본값: {}]
 * @param {string} selected - 선택된 날짜 키 [Optional]
 * @param {function} onSelect - 날짜 클릭 시 실행, 날짜 키를 받음 (없으면 읽기 전용) [Optional]
 * @param {Date} initialDate - 처음 보여줄 주의 기준 날짜 [Optional, 기본값: 오늘]
 *
 * Example usage:
 * <WeekCalendar marks={ marks } counts={ counts } selected={ date } onSelect={ setDate } />
 */
function WeekCalendar({ marks = {}, counts = {}, selected, onSelect, initialDate }) {
  const [weekStart, setWeekStart] = useState(() => getWeekStart(initialDate ?? new Date()));
  const [todayKey] = useState(() => toDateKey(new Date()));
  const isReadOnly = !onSelect;

  const days = Array.from({ length: 7 }, (_, i) => (
    new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i)
  ));
  const lastDay = days[6];
  const isThisWeek = days.some((d) => toDateKey(d) === todayKey);
  const rangeLabel = weekStart.getMonth() === lastDay.getMonth()
    ? `${weekStart.getMonth() + 1}월 ${weekStart.getDate()}일 ~ ${lastDay.getDate()}일`
    : `${weekStart.getMonth() + 1}/${weekStart.getDate()} ~ ${lastDay.getMonth() + 1}/${lastDay.getDate()}`;

  /** 주 이동 (-1: 지난주, 1: 다음주) */
  const moveWeek = (offset) => {
    setWeekStart(new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + offset * 7));
  };

  /** 이번 주로 돌아가고 오늘 선택 */
  const goToday = () => {
    setWeekStart(getWeekStart(new Date()));
    onSelect?.(todayKey);
  };

  return (
    <Box>
      <Box sx={ { display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 } }>
        <IconButton size="small" onClick={ () => moveWeek(-1) } aria-label="지난주">
          <ChevronLeftIcon fontSize="small" />
        </IconButton>
        <Box sx={ { display: 'flex', alignItems: 'center', gap: 0.5 } }>
          <Box sx={ { fontWeight: 700, fontSize: 14 } }>{ rangeLabel }</Box>
          { !isThisWeek && (
            <Button size="small" onClick={ goToday } sx={ { minWidth: 0, py: 0, px: 0.75, fontSize: 12 } }>
              이번 주
            </Button>
          ) }
        </Box>
        <IconButton size="small" onClick={ () => moveWeek(1) } aria-label="다음주">
          <ChevronRightIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={ { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5 } }>
        { days.map((date, i) => {
          const key = toDateKey(date);
          const isToday = key === todayKey;
          const isSelected = key === selected;
          const dotColors = [...new Set(marks[key] ?? [])].slice(0, 3);
          const count = counts[key];
          const isAllDone = count && count.total > 0 && count.done === count.total;
          const dayColor = i === 0 ? '#E5737A' : i === 6 ? '#5A78AE' : 'text.secondary';

          return (
            <Box
              component="button"
              type="button"
              key={ key }
              disabled={ isReadOnly }
              onClick={ () => onSelect?.(key) }
              aria-label={ `${date.getMonth() + 1}월 ${date.getDate()}일 ${WEEK_DAYS[i]}요일` }
              aria-pressed={ isSelected }
              sx={ {
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0.25,
                py: 0.75,
                border: 0,
                borderRadius: 2,
                font: 'inherit',
                cursor: isReadOnly ? 'default' : 'pointer',
                bgcolor: isSelected ? 'primary.main' : isToday ? 'primary.light' : 'transparent',
                color: isSelected ? '#fff' : 'text.primary',
                boxShadow: isToday && !isSelected ? 'inset 0 0 0 1.5px #C9CED8' : 'none',
                '&:hover': { bgcolor: isReadOnly || isSelected ? undefined : 'primary.light' },
              } }
            >
              <Box component="span" sx={ { fontSize: 11, fontWeight: 600, color: isSelected ? 'inherit' : dayColor } }>
                { WEEK_DAYS[i] }
              </Box>
              <Box component="span" sx={ { fontSize: 14, fontWeight: isToday || isSelected ? 800 : 500 } }>
                { date.getDate() }
              </Box>
              <Box component="span" sx={ { display: 'flex', gap: '2px', height: 5 } }>
                { dotColors.map((color) => (
                  <Box
                    component="span"
                    key={ color }
                    sx={ {
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      bgcolor: color,
                      boxShadow: isSelected ? '0 0 0 1px #fff' : 'none',
                    } }
                  />
                )) }
              </Box>
              <Box component="span" sx={ { fontSize: 10, fontWeight: 700, minHeight: 14, opacity: count?.total ? 0.85 : 0 } }>
                { count?.total ? (isAllDone ? '✔' : `${count.done}/${count.total}`) : '-' }
              </Box>
            </Box>
          );
        }) }
      </Box>
    </Box>
  );
}

export default WeekCalendar;
