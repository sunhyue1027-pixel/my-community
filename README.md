# 운동 커뮤니티 🏋️

운동 스케줄과 식단을 관리하는 자기관리 커뮤니티입니다. 근력운동, 유산소, 식단, 체중·인바디, 컨디션 기록을 나눠요.

## 기술 스택
- React + Vite + MUI
- Supabase (Auth + Postgres + RLS) — 별도 백엔드 없이 프론트에서 직접 연결
- GitHub Pages (GitHub Actions 자동 배포)

## 로컬 실행
```bash
npm install
cp .env.example .env   # Supabase URL / anon(publishable) 키 입력
npm run dev
```

## 배포
`main` 브랜치에 push 하면 `.github/workflows/deploy.yml` 이 빌드 후 GitHub Pages 에 배포합니다.
저장소 Secrets 에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 가 필요합니다.
