import Box from '@mui/material/Box';

/**
 * Footer 컴포넌트 - 하단 정보 영역
 *
 * Props: 없음
 *
 * Example usage:
 * <Footer />
 */
function Footer() {
  return (
    <Box
      component="footer"
      sx={ {
        textAlign: 'center',
        fontSize: 13,
        color: 'text.secondary',
        py: 3,
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      } }
    >
      운동 커뮤니티 · 운동과 식단을 관리하는 자기관리 커뮤니티
    </Box>
  );
}

export default Footer;
