# Implementation Plan: [FEATURE]

**Branch**: `001-notion-aws-blog` | **Date**: 2026-01-04 | **Spec**: /specs/001-notion-aws-blog/spec.md
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Notion API 기반 블로그를 Next.js 최신(App Router) + TypeScript로 구현한다. 상태 관리는 Redux Toolkit을 사용하고, 서버 통신은 RTK Query와 fetch를 조합한다. SSR을 기본 전략으로 적용하며, 아키텍처는 Feature Sliced Development(FSD)를 따른다. Notion 토큰 등 비밀키는 GitHub Secrets로 관리한다.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.x, Next.js (App Router, latest), Node.js 20 LTS  
**Primary Dependencies**: next, react, react-dom, @reduxjs/toolkit, react-redux, @reduxjs/toolkit/query (RTK Query), notionhq/client, tailwindcss, formik, @hookform/resolvers  
**Storage**: N/A (컨텐츠 소스는 Notion API)  
**Testing**: Vitest + @testing-library/react; E2E는 Playwright (NEEDS CLARIFICATION: E2E 범위)  
**Target Platform**: Web (SSR), Hosting/CI CD 대상 NEEDS CLARIFICATION (예: Vercel 또는 AWS)  
**Project Type**: web  
**Performance Goals**: Frontend TTI < 2s (3G-fast 프로파일), 상호작용 60fps  
**Constraints**: Constitution 준수: p95 < 200ms(백엔드/에지), 접근성 WCAG 2.1 AA, 비밀키는 repo 외 관리(GitHub Secrets), Tailwind CSS 유틸리티 클래스 사용, Formik으로 폼 관리  
**Scale/Scope**: 초기 개인 블로그 규모 (단일 워크스페이스/수백 포스트 예상 범위) 

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Planned compliance with constitution:
- Lint/format: CI에서 강제 (MUST)
- Tests: 단위/통합 테스트 포함, 커버리지 ≥ 80% (MUST)
- Performance budgets: 프런트 초기 로드 및 SSR 응답 시간 모니터링 (SHOULD/MUST 조합)
- Accessibility: WCAG 2.1 AA 체크 (MUST)
- Security: Secrets은 GitHub Secrets로 관리, 종속성/정적 분석 스캔 (MUST)

Status: No violations identified. E2E 테스트 범위는 Phase 0에서 확정 필요 (NEEDS CLARIFICATION).

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
app/                        # Next.js App Router (SSR 우선)
  (routes)/                 # 라우트 그룹
  blog/
    page.tsx                
  layout.tsx
  page.tsx
src/
  shared/                   # FSD: 공용 유틸/설정
    config/
    lib/
    api/                    # fetch/RTK Query base
  entities/                 # FSD: 도메인 엔티티 (Post, Author 등)
  features/                 # FSD: 상호작용 단위 (검색, 필터 등)
  widgets/                  # FSD: 페이지 구성 위젯 (PostList 등)
  pages/                    # FSD: 페이지 조립 헬퍼(필요시)
  processes/                # FSD: 프로세스(옵션)
  app-providers/            # Redux Store, RTK Query Provider
  styles/
tests/
  unit/
  integration/
  e2e/                      # Playwright (NEEDS CLARIFICATION)
```

**Structure Decision**: Next.js(App Router) 단일 웹 앱 + FSD 레이어링을 채택한다. `src/` 하위에 shared/entities/features/widgets 등의 레이어를 두고, SSR 라우팅은 `app/`에서 관리한다. RTK Query 베이스와 Redux Store는 `src/app-providers/`에 둔다. 스타일링은 Tailwind CSS의 유틸리티 클래스를 사용하고, 폼 처리는 Formik으로 관리한다.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
