import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

/**
 * BrandLogo 컴포넌트 - 운동 커뮤니티 로고 (덤벨 마크 + 워드마크)
 *
 * Props:
 * @param {number} size - 글자 크기(px) [Optional, 기본값: 20]
 *
 * Example usage:
 * <BrandLogo size={ 28 } />
 */
function BrandLogo({ size = 20 }) {
  const mark = Math.round(size * 1.3);

  return (
    <Box
      component={ RouterLink }
      to="/"
      aria-label="운동 커뮤니티 홈"
      sx={ {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: '-0.02em',
        color: 'secondary.main',
        whiteSpace: 'nowrap',
      } }
    >
      <Box
        aria-hidden="true"
        sx={ {
          width: mark,
          height: mark,
          borderRadius: '30%',
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        } }
      >
        <FitnessCenterIcon sx={ { fontSize: mark * 0.62, transform: 'rotate(-45deg)' } } />
      </Box>
      <Box component="span">
        운동 <Box component="span" sx={ { color: 'primary.main' } }>커뮤니티</Box>
      </Box>
    </Box>
  );
}

export default BrandLogo;
