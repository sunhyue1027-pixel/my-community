import Box from '@mui/material/Box';

import UserAvatar from '../ui/user-avatar';

/**
 * TrainerList 컴포넌트 - 커뮤니티에서 활동 중인 헬스 트레이너 목록
 *
 * Props:
 * @param {array} trainers - 트레이너 배열 { id, name, postCount } [Required]
 *
 * Example usage:
 * <TrainerList trainers={ trainers } />
 */
function TrainerList({ trainers }) {
  if (trainers.length === 0) {
    return (
      <Box sx={ { fontSize: 12.5, color: 'text.secondary', textAlign: 'center', py: 1 } }>
        아직 등록된 트레이너가 없어요
      </Box>
    );
  }

  return (
    <Box component="ul" sx={ { listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1 } }>
      { trainers.map((trainer) => (
        <Box component="li" key={ trainer.id } sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
          <UserAvatar name={ trainer.name } size={ 30 } />
          <Box sx={ { flex: 1, minWidth: 0 } }>
            <Box sx={ { fontSize: 13.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }>
              🏅 { trainer.name }
            </Box>
            <Box sx={ { fontSize: 11.5, color: 'text.secondary' } }>
              커뮤니티 글 { trainer.postCount }개
            </Box>
          </Box>
        </Box>
      )) }
    </Box>
  );
}

export default TrainerList;
