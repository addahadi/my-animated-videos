import React from 'react';
import { Img, staticFile } from 'remotion';
import { ChapterPill } from '../../../components/Canvas';
import { Card, Mono, StickerPill } from '../../../components/Labels';
import { PeopleGrid, type InvoiceRow } from '../../../components/Cost';
import { arabic } from '../../../fonts';
import { pop, ramp, useClock } from '../../../lib/time';
import { SPRING, theme } from '../../../theme';

export const L = theme.light;
export const D = theme.dark;
export const A = theme.accent;

export const GTA_LOGO = { src: 'gta6-cost/images/gta6-logo.png', w: 960, h: 745 };
export const ROCKSTAR_LOGO = { src: 'gta6-cost/images/rockstar-logo.png', w: 960, h: 884 };
export const BURJ = { src: 'gta6-cost/images/burj-khalifa.jpg', w: 960, h: 720 };

/** clock + spring sugar for scenes: P(at) = pop spring from absolute time `at` */
export const useScene = () => {
  const { t, fps } = useClock();
  const P = (at: number, cfg: keyof typeof SPRING = 'pop') => pop(t, at, fps, SPRING[cfg]);
  const R = (a: number, b: number) => ramp(t, a, b);
  return { t, fps, P, R };
};

export const Logo: React.FC<{ img: { src: string; w: number; h: number }; width: number; style?: React.CSSProperties }> = ({ img, width, style }) => (
  <Img src={staticFile(img.src)} style={{ position: 'absolute', width, height: (width * img.h) / img.w, ...style }} />
);

/** Real logo on a small card panel (brand-logo rule: logos sit on panels). */
export const LogoPanel: React.FC<{ img: { src: string; w: number; h: number }; size: number; p: number; style?: React.CSSProperties }> = ({ img, size, p, style }) => (
  <Card style={{ width: size, height: size, opacity: Math.min(1, p * 3), scale: `${0.6 + 0.4 * p}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}>
    <Img src={staticFile(img.src)} style={{ width: size * 0.74, height: (size * 0.74 * img.h) / img.w }} />
  </Card>
);

export const Chapter: React.FC<{ text: string; at: number; mode?: 'light' | 'dark' }> = ({ text, at, mode = 'light' }) => {
  const { P } = useScene();
  return <ChapterPill text={text} p={P(at)} mode={mode} />;
};

/** "invoice row filled" chip used at the end of each chapter */
export const DoneChip: React.FC<{ text: string; p: number; style?: React.CSSProperties }> = ({ text, p, style }) => (
  <StickerPill
    text={text}
    tone="green"
    p={p}
    rotate={-3}
    size={34}
    style={style}
    icon={
      <svg width="30" height="30" viewBox="0 0 24 24">
        <path d="M4 12l5 5 11-11" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    }
  />
);

/* ---------- the invoice spine (scenes 2, 8, 23, 24) ---------- */

export const INVOICE = { left: 190, top: 420, width: 700, title: 'GTA 6 · INVOICE', heading: 'الفاتورة' };

/** scene 2 / 8 rows: salaries (known `k`, highlighted, optional amount), the other three unknown */
export const salaryRows = (k: number, value?: string, rp: number[] = [1, 1, 1, 1]): InvoiceRow[] => [
  { label: 'شهريات', known: k, hl: k, value, tone: 'yellow', p: rp[0] },
  { label: '', known: 0, p: rp[1] },
  { label: '', known: 0, p: rp[2] },
  { label: '', known: 0, p: rp[3] },
];

/** the staff grid under the invoice (scenes 2 and 8): 208 dots */
export const StaffStrip: React.FC<{ shown: number; pulse?: number; phase?: number; p?: number }> = ({ shown, pulse = 0, phase = 0, p = 1 }) => (
  <div style={{ opacity: p }}>
    <PeopleGrid n={208} cols={26} dot={20} gap={7} shown={shown} pulse={pulse} phase={phase} style={{ left: 192, top: 1030 }} />
  </div>
);

export const Headline: React.FC<{ children: React.ReactNode; size?: number; p: number; style?: React.CSSProperties }> = ({ children, size = 64, p, style }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, p * 3), translate: `0px ${(1 - Math.min(p, 1)) * 24}px`, ...style }}>
    <div dir="rtl" style={{ fontFamily: arabic, fontWeight: 900, fontSize: size, color: L.ink, lineHeight: 1.15, whiteSpace: 'nowrap' }}>
      {children}
    </div>
  </div>
);

export const Ltr: React.FC<{ children: React.ReactNode }> = ({ children }) => <bdi dir="ltr">{children}</bdi>;

export { Mono };
