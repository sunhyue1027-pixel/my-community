import { createTheme } from '@mui/material/styles';

/**
 * 운동 커뮤니티 테마 - 블랙에 가까운 딥 네이비 + 화이트 (운동·식단 관리)
 */
const theme = createTheme({
  palette: {
    primary: {
      main: '#16213A',
      light: '#E6E9EF',
      dark: '#0B1222',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#070B14',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E7E9ED', // 은은한 쿨 그레이 배경 (흰 카드가 또렷하게 보이도록)
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0E1424',
      secondary: '#586174',
    },
    divider: '#E2E5EB',
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Pretendard", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3 },
    h2: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3 },
    h3: { fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.35 },
    h4: { fontWeight: 700, lineHeight: 1.4 },
    h5: { fontWeight: 700, lineHeight: 1.4 },
    h6: { fontWeight: 700, lineHeight: 1.4 },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  spacing: 8,
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 10 } },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: {
          borderColor: '#E2E5EB',
          boxShadow: '0 1px 2px rgba(14, 20, 36, 0.05), 0 4px 16px rgba(14, 20, 36, 0.06)',
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
});

export default theme;
