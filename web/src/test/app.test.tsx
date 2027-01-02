import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import {
  DEVELOPING_PROJECTS,
  LIVE_PROJECTS,
  PLANNED_PROJECTS,
} from '../data/projects';
import { siteConfig } from '../data/siteConfig';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>
  );
}

describe('Dreamik Studio Public Portal', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark');
    localStorage.clear();
  });

  it('renders Home with 4 live projects and name-only developing/planned items', () => {
    renderAt('/');
    expect(screen.getAllByText('Dreamik Studio').length).toBeGreaterThan(0);
    for (const p of LIVE_PROJECTS) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    }
    for (const p of DEVELOPING_PROJECTS) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    }
    for (const p of PLANNED_PROJECTS) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    }
  });

  it('defaults to light mode regardless of OS dark preference, then toggles and persists', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;

    try {
      renderAt('/');
      const toggleBtn = screen.getByRole('button', { name: '다크 모드로 전환' });
      expect(document.documentElement.classList.contains('dark')).toBe(false);

      fireEvent.click(toggleBtn);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('dreamik:theme')).toBe('dark');

      const lightBtn = screen.getByRole('button', { name: '라이트 모드로 전환' });
      fireEvent.click(lightBtn);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(localStorage.getItem('dreamik:theme')).toBe('light');
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('merges Docs/FAQ/Policy cleanly into Apps and AppDetail', () => {
    const { unmount } = renderAt('/apps');
    expect(screen.getByText('운영 중인 앱 · 사용 가이드')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '자주 묻는 질문 (FAQ)' })).toBeInTheDocument();
    unmount();

    renderAt('/apps/grim-ilgi');
    expect(screen.getByRole('heading', { name: '그림일기 (Grim-Ilgi)' })).toBeInTheDocument();
    expect(screen.getByText('그림일기 (Grim-Ilgi) 사용 가이드')).toBeInTheDocument();
  });

  it('renders detailed Tech Stack page with patterns and troubleshooting highlights', () => {
    renderAt('/stack');
    expect(screen.getByText('사용된 기술 스택 상세 설명')).toBeInTheDocument();
    expect(screen.getByText('서비스 성격별 3가지 운영 아키텍처 패턴')).toBeInTheDocument();
    expect(screen.getByText('실전 문제 해결 & 엔지니어링 표준')).toBeInTheDocument();
  });

  it('renders Profile with dreamik handle and support email', () => {
    renderAt('/profile');
    expect(screen.getByRole('heading', { name: 'dreamik' })).toBeInTheDocument();
    expect(screen.getAllByText(siteConfig.contactEmail).length).toBeGreaterThan(0);
  });

  it('renders Privacy Policy and Terms of Service for studio and individual apps', () => {
    const { unmount } = renderAt('/terms');
    expect(screen.getByRole('heading', { name: 'Dreamik Studio 서비스 이용약관' })).toBeInTheDocument();
    expect(screen.getByText('제1조 (목적)')).toBeInTheDocument();
    unmount();

    renderAt('/apps/disciple/privacy');
    expect(screen.getByRole('heading', { name: 'Disciple 개인정보처리방침' })).toBeInTheDocument();
  });

  it('provides Skip-to-Content link and Escape-closable mobile menu', () => {
    renderAt('/');
    const skipLink = screen.getByRole('link', { name: '본문으로 건너뛰기' });
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(document.getElementById('main-content')).toBeInTheDocument();

    const menuBtn = screen.getByRole('button', { name: '메뉴 열기' });
    fireEvent.click(menuBtn);
    expect(screen.getByRole('navigation', { name: '모바일 메뉴' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('navigation', { name: '모바일 메뉴' })).not.toBeInTheDocument();
  });

  it('renders public Design Interface Guidelines page (/design) with interactive demo', () => {
    renderAt('/design');
    expect(
      screen.getByRole('heading', { name: 'Dreamik Studio 디자인 인터페이스 가이드라인' })
    ).toBeInTheDocument();
    expect(screen.getByText('5대 통합 인터페이스 원칙')).toBeInTheDocument();
    expect(screen.getByText('시맨틱 컬러 · 표면 계층 토큰 (실시간 테마 연동)')).toBeInTheDocument();

    const demoBtn = screen.getByRole('button', { name: /Primary CTA/ });
    fireEvent.click(demoBtn);
    expect(screen.getByText('1회 클릭')).toBeInTheDocument();
  });
});
