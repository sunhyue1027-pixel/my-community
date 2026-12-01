import { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import PageLayout from '../components/common/page-layout';
import LoadingView from '../components/ui/loading-view';
import { useAuth } from '../hooks/use-auth';
import { supabase } from '../lib/supabase';
import { CATEGORIES, COMMUNITY_CATEGORIES, MOODS, isCommunityCategory } from '../utils/constants';
import { toDateKey } from '../utils/date-utils';

const labelSx = { fontSize: 13.5, fontWeight: 600, color: 'text.secondary', mb: 1 };

/**
 * PostFormPage 컴포넌트 - 새 기록 작성 / 수정 (URL에 :id가 있으면 수정 모드)
 * ?type=community&category=qna 로 들어오면 커뮤니티 글쓰기 모드 (날짜·컨디션 없이 작성)
 *
 * Props: 없음
 *
 * Example usage:
 * <Route path="/write" element={ <PostFormPage /> } />
 */
function PostFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => {
    const initialCategory = searchParams.get('category');
    const isCommunityStart = searchParams.get('type') === 'community';
    return {
      title: '',
      content: '',
      category: isCommunityStart
        ? (isCommunityCategory(initialCategory) ? initialCategory : COMMUNITY_CATEGORIES[0].value)
        : 'workout',
      schedule_date: toDateKey(new Date()),
      mood: '',
    };
  });
  const [isLoading, setIsLoading] = useState(isEdit);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const isCommunity = isCommunityCategory(form.category);
  const backTo = isEdit ? `/posts/${id}` : isCommunity ? '/community' : '/';
  const categoryOptions = isCommunity ? COMMUNITY_CATEGORIES : CATEGORIES;

  useEffect(() => {
    if (!isEdit || !profile) return;
    supabase
      .from('posts')
      .select('title, content, category, schedule_date, mood, user_id')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        // 본인 글이 아니면 상세 페이지로 돌려보냄
        if (!data || data.user_id !== profile.id) {
          navigate(`/posts/${id}`, { replace: true });
          return;
        }
        setForm({
          title: data.title,
          content: data.content,
          category: data.category,
          schedule_date: data.schedule_date ?? '',
          mood: data.mood ?? '',
        });
        setIsLoading(false);
      });
  }, [id, isEdit, profile, navigate]);

  const handleChange = (name, value) => setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      setError('제목과 내용을 입력해주세요.');
      return;
    }
    if (!profile) {
      setError('프로필 정보를 불러오는 중이에요. 잠시 후 다시 시도해주세요.');
      return;
    }
    setIsSaving(true);
    setError('');

    const payload = {
      title: form.title.trim(),
      content: form.content.trim(),
      category: form.category,
      // 커뮤니티 글은 캘린더에 표시하지 않음
      schedule_date: isCommunity ? null : form.schedule_date || null,
      mood: isCommunity ? null : form.mood || null,
    };

    const { data, error: saveError } = isEdit
      ? await supabase.from('posts').update(payload).eq('id', id).select('id').single()
      : await supabase.from('posts').insert({ ...payload, user_id: profile.id }).select('id').single();

    setIsSaving(false);
    if (saveError) {
      setError('저장하지 못했어요. 잠시 후 다시 시도해주세요.');
      return;
    }
    navigate(`/posts/${data.id}`);
  };

  if (isLoading) return <LoadingView />;

  return (
    <PageLayout maxWidth="md">
      <Button component={ RouterLink } to={ backTo } startIcon={ <ArrowBackIcon /> } sx={ { color: 'text.secondary', mb: 2 } }>
        돌아가기
      </Button>

      <Paper
        variant="outlined"
        component="form"
        onSubmit={ handleSubmit }
        sx={ { p: { xs: 2.5, md: 4 }, borderRadius: 3.5, display: 'flex', flexDirection: 'column', gap: 3 } }
      >
        <Box component="h1" sx={ { m: 0, fontSize: { xs: '1.4rem', md: '1.6rem' }, fontWeight: 800 } }>
          { isCommunity
            ? (isEdit ? '커뮤니티 글 수정하기' : '커뮤니티 글쓰기')
            : (isEdit ? '기록 수정하기' : '오늘의 기록 남기기') }
        </Box>

        <Box>
          <Box sx={ labelSx }>{ isCommunity ? '게시판' : '카테고리' }</Box>
          <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 0.75 } }>
            { categoryOptions.map((c) => (
              <Chip
                key={ c.value }
                label={ `${c.icon} ${c.label}` }
                clickable
                onClick={ () => handleChange('category', c.value) }
                variant={ form.category === c.value ? 'filled' : 'outlined' }
                color={ form.category === c.value ? 'secondary' : 'default' }
              />
            )) }
          </Box>
        </Box>

        { isCommunity && form.category === 'qna' && (
          <Alert severity="info" sx={ { py: 0.25 } }>
            🏅 트레이너 회원이 답변을 달면 글에 &lsquo;트레이너 답변&rsquo; 표시가 붙어요. 운동 부위, 경력, 통증 여부를 적으면 더 정확한 답을 받을 수 있어요.
          </Alert>
        ) }

        { !isCommunity && (
          <Grid container spacing={ 2 }>
            <Grid size={ { xs: 12, sm: 6 } }>
              <Box sx={ labelSx }>운동·식단 날짜 (캘린더에 표시돼요)</Box>
              <TextField
                type="date"
                fullWidth
                value={ form.schedule_date }
                onChange={ (e) => handleChange('schedule_date', e.target.value) }
              />
            </Grid>
            <Grid size={ { xs: 12, sm: 6 } }>
              <Box sx={ labelSx }>오늘의 컨디션</Box>
              <ToggleButtonGroup
                exclusive
                value={ form.mood }
                onChange={ (_e, value) => handleChange('mood', value ?? '') }
                aria-label="오늘의 컨디션"
              >
                { MOODS.map((m) => (
                  <ToggleButton key={ m.value } value={ m.value } title={ m.label } aria-label={ m.label } sx={ { fontSize: 22, px: 1.5, py: 0.75 } }>
                    { m.icon }
                  </ToggleButton>
                )) }
              </ToggleButtonGroup>
            </Grid>
          </Grid>
        ) }

        <TextField
          label="제목"
          value={ form.title }
          onChange={ (e) => handleChange('title', e.target.value) }
          placeholder={ isCommunity ? '예) 스쿼트할 때 무릎이 아파요' : '예) 이번 주 하체 루틴 정리' }
          slotProps={ { htmlInput: { maxLength: 100 } } }
        />

        <TextField
          label="내용"
          value={ form.content }
          onChange={ (e) => handleChange('content', e.target.value) }
          multiline
          minRows={ 10 }
          placeholder={ isCommunity
            ? '트레이너와 회원들에게 묻고 싶은 내용이나 나누고 싶은 운동 이야기를 적어주세요.\n\n- 운동 경력: 6개월\n- 고민: 벤치프레스 정체기'
            : '오늘의 운동과 식단을 자유롭게 기록해 보세요.\n\n- 스쿼트 5세트 × 10회\n- 러닝 5km 30분\n- 점심: 닭가슴살 샐러드' }
          slotProps={ { htmlInput: { maxLength: 10000 } } }
        />

        { error && <Alert severity="error">{ error }</Alert> }

        <Box sx={ { display: 'flex', justifyContent: 'flex-end', gap: 1 } }>
          <Button component={ RouterLink } to={ backTo } variant="outlined" color="inherit" sx={ { borderColor: 'divider' } }>
            취소
          </Button>
          <Button type="submit" variant="contained" disabled={ isSaving }>
            { isSaving ? '저장 중…' : isEdit ? '수정 완료' : isCommunity ? '등록하기' : '기록하기' }
          </Button>
        </Box>
      </Paper>
    </PageLayout>
  );
}

export default PostFormPage;
