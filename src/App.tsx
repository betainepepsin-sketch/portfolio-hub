```tsx
import { useEffect, useRef, useState } from 'react';
import type { WheelEvent, PointerEvent } from 'react';

interface HubMenuItem {
  id: string;
  label: string;
  src: string;
  to: string;
  external?: boolean;
}

const HUB_ASSETS = {
  background: '/images/bg-dock.webp',
  welcomeButton: '/images/btn-welcome-explore.webp',
} as const;

const MENU_ITEMS: HubMenuItem[] = [
  {
    id: 'erp',
    label: 'ERP T100',
    src: '/images/Gemini_01.webp',
    to: 'https://erp-data-governance-demo-cmz7nog9imzwxarytzhpcc.streamlit.app/',
    external: true,
  },
  {
    id: 'aps',
    label: 'APS 智慧排程',
    src: '/images/Gemini_02.webp',
    to: '/aps',
  },
  {
    id: 'aoi',
    label: 'AOI 自動光學檢測',
    src: '/images/Gemini_03.webp',
    to: '/aoi',
  },
  {
    id: 'alert',
    label: 'AI 預警 & 通知',
    src: '/images/Gemini_04.webp',
    to: '/alert',
  },
  {
    id: 'rag',
    label: 'AI 客服 & 知識庫',
    src: '/images/Gemini_05.webp',
    to: '/rag',
  },
  {
    id: 'train',
    label: 'AI 模型訓練 & 調校',
    src: '/images/Gemini_06.webp',
    to: '/training',
  },
  {
    id: 'lottery',
    label: '三星彩預測模型',
    src: '/images/Gemini_07.webp',
    to: 'https://three-star-predictor.vercel.app/',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    src: '/images/Gemini_08.webp',
    to: 'https://github.com/你的帳號',
    external: true,
  },
];

export default function App() {
  const [expanded, setExpanded] = useState(false);
  const [scrollPos, setScrollPos] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const navRef = useRef<HTMLElement | null>(null);

  // 背景防回彈與捲動鎖定
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const previousHtml = {
      overflow: html.style.overflow,
      overscrollBehavior: html.style.overscrollBehavior,
    };

    const previousBody = {
      overflow: body.style.overflow,
      overscrollBehavior: body.style.overscrollBehavior,
      position: body.style.position,
      width: body.style.width,
    };

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';

    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    body.style.position = 'relative';
    body.style.width = '100%';

    return () => {
      html.style.overflow = previousHtml.overflow;
      html.style.overscrollBehavior =
        previousHtml.overscrollBehavior;

      body.style.overflow = previousBody.overflow;
      body.style.overscrollBehavior =
        previousBody.overscrollBehavior;
      body.style.position = previousBody.position;
      body.style.width = previousBody.width;
    };
  }, []);

  // 進入首頁 0.5 秒後自動展開
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setExpanded(true);
    }, 200);

    return () => window.clearTimeout(timer);
  }, []);

  // 手動展開
  const handleExpand = () => {
    setExpanded(true);
  };

  // 滾輪控制 3D 滾筒視差
  const handleWheel = (e: WheelEvent<HTMLElement>) => {
    if (!expanded) return;

    e.preventDefault();

    setScrollPos((prev) => {
      const next = prev + e.deltaY * 0.006;
      return Math.max(-1.85, Math.min(1.85, next));
    });
  };

  // 滑鼠移動控制 3D 傾斜
  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!expanded || !navRef.current) return;
    if (e.pointerType === 'touch') return;

    const rect = navRef.current.getBoundingClientRect();

    const ratio =
      (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

    setScrollPos((prev) => {
      const next = prev * 0.25 + ratio * 1.8;
      return Math.max(-1.85, Math.min(1.85, next));
    });
  };

  // 離開導覽區域時平滑回正
  const handlePointerLeave = () => {
    setHoveredId(null);
    setScrollPos(0);
  };

  // 開啟模組
  const handleNavigate = (item: HubMenuItem) => {
    if (item.external) {
      window.open(item.to, '_blank', 'noopener,noreferrer');
      return;
    }

    window.location.href = item.to;
  };

  return (
    <main
      className="
        relative
        isolate
        h-screen
        h-[100dvh]
        w-full
        overflow-hidden
        overscroll-none
        bg-[#080d16]
        select-none
      "
      style={{
        touchAction: 'pan-y',
      }}
    >
      {/* 背景圖片 */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-center
          bg-cover
          bg-no-repeat
        "
        style={{
          backgroundImage: `url("${HUB_ASSETS.background}")`,
        }}
      />

      {/* 背景光影 */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-[1]
          bg-gradient-to-b
          from-black/10
          via-transparent
          to-black/30
        "
      />

      {/* Welcome 主按鈕 */}
      <button
        type="button"
        aria-label="Welcome Explore"
        onClick={handleExpand}
        tabIndex={expanded ? -1 : 0}
        className={`
          absolute
          z-30
          top-[50%]
          left-[51%]
          -translate-x-1/2
          -translate-y-1/2
          rotate-[1deg]
          border-0
          bg-transparent
          p-0
          outline-none
          transition-all
          duration-1000
          ease-in-out
          ${
            expanded
              ? 'pointer-events-none scale-90 opacity-0'
              : 'cursor-pointer scale-100 opacity-100 hover:scale-[1.04]'
          }
        `}
        style={{
          width: 'min(82vw, 520px)',
        }}
      >
        <img
          src={HUB_ASSETS.welcomeButton}
          alt="Welcome — Explore"
          draggable={false}
          className="block h-auto w-full"
          style={{
            filter:
              'drop-shadow(0 0 12px rgba(83,174,255,0.35)) drop-shadow(0 0 18px rgba(255,145,65,0.20))',
          }}
        />
      </button>

      {/* 8 顆模組按鈕 */}
      <section
        className={`
          absolute
          z-20
          left-1/2
          bottom-[calc(env(safe-area-inset-bottom)+8px)]
          w-[88vw]
          max-w-[760px]
          transition-[transform,opacity]
          duration-[1400ms]
          ease-[cubic-bezier(0.16,1,0.3,1)]
          ${
            expanded
              ? 'opacity-100'
              : 'pointer-events-none opacity-0'
          }
        `}
        style={{
          perspective: '1200px',
          visibility: expanded ? 'visible' : 'hidden',
          transform: expanded
            ? 'translateX(-50%)'
            : 'translate(-50%, 4rem)',
        }}
      >
        <nav
          ref={navRef}
          aria-label="Portfolio modules"
          onWheel={handleWheel}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="
            flex
            flex-col
            items-center
            overflow-x-hidden
            overflow-y-auto
            px-4
            pt-3
            pb-1
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
          style={{
            boxSizing: 'border-box',
            maxHeight:
              'calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 16px)',
            perspective: '1200px',
            transformStyle: 'preserve-3d',
            overscrollBehavior: 'contain',
            touchAction: 'pan-y',
          }}
        >
          {MENU_ITEMS.map((item, index) => {
            const isHovered = hoveredId === item.id;

            const position =
              index - (MENU_ITEMS.length - 1) / 2;

            const rotation = isHovered
              ? 0
              : position * scrollPos * 10;

            const depth = isHovered
              ? 56
              : -Math.abs(position) * 5;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`開啟 ${item.label}`}
                onClick={() => handleNavigate(item)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') {
                    setHoveredId(item.id);
                  }
                }}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                className={`
                  group
                  relative
                  block
                  w-full
                  shrink-0
                  cursor-pointer
                  border-0
                  bg-transparent
                  p-0
                  outline-none
                  transition-[transform,filter]
                  duration-150
                  ease-out
                  h-[clamp(58px,9.5dvh,84px)]
                  sm:h-[clamp(84px,10vw,102px)]
                  ${isHovered ? 'z-50' : 'z-10'}
                `}
                style={{
                  marginTop:
                    index === 0
                      ? '0px'
                      : 'clamp(-42px, -4.2dvh, -23px)',

                  transform: `
                    rotateX(${rotation.toFixed(2)}deg)
                    translateZ(${depth}px)
                    scale(${isHovered ? 1.06 : 1})
                  `,

                  transformStyle: 'preserve-3d',
                  transformOrigin: 'center center',

                  filter: isHovered
                    ? 'drop-shadow(0 0 6px rgba(74,177,255,0.85)) drop-shadow(0 0 8px rgba(255,142,65,0.72))'
                    : 'drop-shadow(0 2px 4px rgba(0,0,0,0.45))',
                }}
              >
                {/* 保留原始素材，不額外添加框線或徽章 */}
                <img
                  src={item.src}
                  alt={item.label}
                  draggable={false}
                  loading="eager"
                  className="
                    block
                    h-full
                    w-full
                    select-none
                    object-contain
                  "
                  style={{
                    backfaceVisibility: 'hidden',
                  }}
                />
              </button>
            );
          })}
        </nav>
      </section>
    </main>
  );
}
```