import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';

import TrainerList from '../components/community/trainer-list';
import PageLayout from '../components/common/page-layout';
import CategoryMenu from '../components/post/category-menu';
import PostCard from '../components/post/post-card';
import EmptyState from '../components/ui/empty-state';
import LoadingView from '../components/ui/loading-view';
import SidePanel from '../components/ui/side-panel';
import { useAuth } from '../hooks/use-auth';
import { supabase } from '../lib/supabase';
import { COMMUNITY_CATEGORIES, getCategory } from '../utils/constants';

const COMMUNITY_VALUES = COMMUNITY_CATEGORIES.map((c) => c.value);

/**
 * CommunityPage 컴포넌트 - 헬스 트레이너와 소통하고 운동 관련 글을 나누는 커뮤니티 게시판
 *
 * Props: 없음
 *
 * Example usage:
 * <Route path="/community" element={ <CommunityPage /> } />
 */
function CommunityPage() {
  const { profile } = useAuth();
  const [posts, setPosts] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [isTrainerOnly, setIsTrainerOnly] = useState(false);

  useEffect(() => {
    Promise.all([
      supabase
        .from('posts')
        .select('id, title, content, category, created_at, author:users(id, name, role), comments(id, author:users(role))')
        .in('category', COMMUNITY_VALUES)
        .order('created_at', { ascending: false }),
      supabase.from('users').select('id, name').eq('role', 'trainer').order('name'),
    ]).then(([postResult, trainerResult]) => {
      if (postResult.error) {
        setError('게시물을 불러오지 못했어요.');
      } else {
        setPosts(postResult.data.map((p) => ({
          ...p,
          commentCount: p.comments.length,
          hasTrainerAnswer: p.comments.some((c) => c.author?.role === 'trainer'),
        })));
      }
      setTrainers(trainerResult.data ?? []);
      setIsLoading(false);
    });
  }, []);

  /** 카테고리별 게시물 수 */
  const counts = useMemo(() => {
    const result = { all: posts.length };
    posts.forEach((p) => {
      result[p.category] = (result[p.category] ?? 0) + 1;
    });
    return result;
  }, [posts]);

  /** 트레이너별 커뮤니티 글 수 */
  const trainersWithCount = useMemo(() => trainers.map((t) => ({
    ...t,
    postCount: posts.filter((p) => p.author?.id === t.id).length,
  })), [trainers, posts]);

  /** 필터 적용된 목록 */
  const visiblePosts = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return posts
      .filter((p) => category === 'all' || p.category === category)
      .filter((p) => !isTrainerOnly || p.author?.role === 'trainer' || p.hasTrainerAnswer)
      .filter((p) => !keyword || p.title.toLowerCase().includes(keyword) || p.content.toLowerCase().includes(keyword));
  }, [posts, category, query, isTrainerOnly]);

  const currentCategory = category === 'all' ? null : getCategory(category);
  const writeTo = `/write?type=community&category=${category === 'all' ? 'qna' : category}`;

  return (
    <PageLayout>
      <Grid container spacing={ 3.5 }>
        <Grid size={ { xs: 12, md: 3 } } sx={ { order: { xs: 2, md: 1 } } }>
          <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2, position: { md: 'sticky' }, top: { md: 88 } } }>
            <SidePanel title="게시판">
              <CategoryMenu
                selected={ category }
                counts={ counts }
                onSelect={ setCategory }
                categories={ COMMUNITY_CATEGORIES }
              />
            </SidePanel>
            <SidePanel title="활동 중인 트레이너">
              <TrainerList trainers={ trainersWithCount } />
              <Button
                component={ RouterLink }
                to={ profile ? '/write?type=community&category=qna' : '/login' }
                variant="outlined"
                size="small"
                fullWidth
                sx={ { mt: 1.75 } }
              >
                🙋 트레이너에게 질문하기
              </Button>
            </SidePanel>
          </Box>
        </Grid>

        <Grid size={ { xs: 12, md: 9 } } sx={ { order: { xs: 1, md: 2 } } }>
          <Box sx={ { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 2.5 } }>
            <Box>
              <Box sx={ { fontSize: 14, color: 'primary.main', fontWeight: 600, mb: 0.5 } }>
                헬스 트레이너에게 묻고, 운동 이야기를 나눠요
              </Box>
              <Box component="h1" sx={ { m: 0, fontSize: { xs: '1.6rem', md: '1.9rem' }, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.3 } }>
                { currentCategory ? `${currentCategory.icon} ${currentCategory.label}` : '💬 운동 커뮤니티' }
              </Box>
            </Box>
            { profile && (
              <Button component={ RouterLink } to={ writeTo } variant="contained" startIcon={ <AddIcon /> }>
                글쓰기
              </Button>
            ) }
          </Box>

          <Box sx={ { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1.5, mb: 2.25 } }>
            <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 0.75 } }>
              { [{ value: 'all', label: '전체' }, ...COMMUNITY_CATEGORIES].map((c) => (
                <Chip
                  key={ c.value }
                  label={ c.label }
                  size="small"
                  clickable
                  onClick={ () => setCategory(c.value) }
                  variant={ category === c.value ? 'filled' : 'outlined' }
                  color={ category === c.value ? 'secondary' : 'default' }
                  sx={ { fontSize: 12, bgcolor: category === c.value ? undefined : 'background.paper' } }
                />
              )) }
              <Chip
                label="🏅 트레이너 참여 글"
                size="small"
                clickable
                onClick={ () => setIsTrainerOnly((prev) => !prev) }
                variant={ isTrainerOnly ? 'filled' : 'outlined' }
                sx={ {
                  fontSize: 12,
                  color: isTrainerOnly ? '#fff' : '#0F766E',
                  bgcolor: isTrainerOnly ? '#0F766E' : 'background.paper',
                  borderColor: '#0F766E66',
                  '&:hover': { bgcolor: isTrainerOnly ? '#0F766E' : '#0F766E14' },
                } }
              />
            </Box>
            <TextField
              size="small"
              value={ query }
              onChange={ (e) => setQuery(e.target.value) }
              placeholder="제목·내용 검색"
              sx={ { width: { xs: '100%', sm: 220 }, bgcolor: 'background.paper' } }
              slotProps={ {
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              } }
            />
          </Box>

          { isLoading && <LoadingView /> }
          { !isLoading && error && <EmptyState message={ error } /> }
          { !isLoading && !error && visiblePosts.length === 0 && (
            <EmptyState message="아직 글이 없어요. 첫 질문을 남겨보세요!">
              <Button component={ RouterLink } to={ profile ? writeTo : '/login' } variant="contained" size="small">
                { profile ? '글쓰기' : '로그인하고 참여하기' }
              </Button>
            </EmptyState>
          ) }
          { !isLoading && !error && visiblePosts.length > 0 && (
            <Box sx={ { display: 'flex', flexDirection: 'column', gap: 1.5 } }>
              { visiblePosts.map((post) => <PostCard key={ post.id } post={ post } />) }
            </Box>
          ) }
        </Grid>
      </Grid>
    </PageLayout>
  );
}

export default CommunityPage;
