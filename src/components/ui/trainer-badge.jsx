import Chip from '@mui/material/Chip';

/**
 * TrainerBadge 컴포넌트 - 헬스 트레이너 회원 표시 배지
 *
 * Props:
 * @param {string} role - 회원 유형 ('member' | 'trainer'), 트레이너일 때만 표시 [Optional]
 *
 * Example usage:
 * <TrainerBadge role={ author.role } />
 */
function TrainerBadge({ role }) {
  if (role !== 'trainer') return null;

  return (
    <Chip
      label="🏅 트레이너"
      size="small"
      sx={ { height: 20, fontSize: 11, fontWeight: 700, color: '#0F766E', bgcolor: '#0F766E14' } }
    />
  );
}

export default TrainerBadge;
