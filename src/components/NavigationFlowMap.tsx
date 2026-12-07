import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, ZoomIn, ZoomOut } from 'lucide-react';
import { FLOW_EDGES, FLOW_NODES, SCREEN_MAP } from '../data/safezamData';
import type { FlowEdge, ScreenId } from '../types/safezam';

interface NavigationFlowMapProps {
  selectedScreen: ScreenId;
  onSelectScreen: (id: ScreenId) => void;
  onOpenInPrototype: (id: ScreenId) => void;
}

const NODE_W = 156;
const NODE_H = 74;

const EDGE_COLORS: Record<FlowEdge['kind'], string> = {
  primary: '#0F6E42',
  auth: '#4E6B5C',
  tab: '#175B70',
  support: '#9A4218',
};

function computeEdgePath(fromId: ScreenId, toId: ScreenId) {
  const from = FLOW_NODES.find((n) => n.id === fromId);
  const to = FLOW_NODES.find((n) => n.id === toId);
  if (!from || !to) return { d: '', lx: 0, ly: 0 };

  const fcX = from.x + NODE_W / 2;
  const fcY = from.y + NODE_H / 2;
  const tcX = to.x + NODE_W / 2;
  const tcY = to.y + NODE_H / 2;

  const sameRow = Math.abs(from.y - to.y) < 12;

  if (sameRow) {
    const goRight = tcX > fcX;
    const x1 = goRight ? from.x + NODE_W : from.x;
    const x2 = goRight ? to.x : to.x + NODE_W;
    // Slight arc if non-adjacent horizontal jump or bidirectional edge
    const isReturn = fromId === 'forgot-password' && toId === 'login';
    const arc = isReturn ? 26 : Math.abs(x2 - x1) > 120 ? -36 : 0;
    const midX = (x1 + x2) / 2;
    const midY = fcY + arc;
    const d = arc === 0 ? `M ${x1} ${fcY} L ${x2} ${tcY}` : `M ${x1} ${fcY} Q ${midX} ${midY} ${x2} ${tcY}`;
    return { d, lx: midX, ly: midY - (arc === 0 ? 8 : 2) };
  }

  // Vertical / diagonal smooth cubic bezier
  const goDown = tcY > fcY;
  const startX = fcX;
  const startY = goDown ? from.y + NODE_H : from.y;
  const endX = tcX;
  const endY = goDown ? to.y : to.y + NODE_H;
  const midY = (startY + endY) / 2;

  const d = `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`;
  return { d, lx: (startX + endX) / 2, ly: midY - 6 };
}

export function NavigationFlowMap({
  selectedScreen,
  onSelectScreen,
  onOpenInPrototype,
}: NavigationFlowMapProps) {
  const [filterKind, setFilterKind] = useState<'all' | FlowEdge['kind']>('all');
  const [zoom, setZoom] = useState(1);

  const visibleEdges = useMemo(
    () => (filterKind === 'all' ? FLOW_EDGES : FLOW_EDGES.filter((e) => e.kind === filterKind)),
    [filterKind]
  );

  const activeMeta = SCREEN_MAP[selectedScreen];

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DCE5DF]">
        <div>
          <p className="text-xs font-medium text-[#0F6E42]">Screen 12 · Information Architecture</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#102018] tracking-tight mt-1 text-balance">
            SafeZam User Navigation Map
          </h1>
          <p className="text-sm text-[#55695E] mt-1.5 max-w-2xl">
            Interactive flow connecting all 14 Android screens across Entry, Authentication, Core Bottom-Tab Modules, and Confidential Zamfara Care pathways. Select any node to highlight its links.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Flow filter segmented control */}
          <div className="flex items-center gap-1 p-1 bg-white border border-[#DCE5DF] rounded-xl">
            {(
              [
                { id: 'all', label: 'All Flows' },
                { id: 'primary', label: 'Primary' },
                { id: 'auth', label: 'Auth' },
                { id: 'tab', label: 'Bottom Nav' },
                { id: 'support', label: 'Deep Links' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilterKind(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  filterKind === opt.id
                    ? 'bg-[#0F6E42] text-white'
                    : 'text-[#55695E] hover:text-[#102018]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Zoom */}
          <div className="flex items-center gap-1 bg-white border border-[#DCE5DF] rounded-xl p-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
              className="w-8 h-7 rounded-lg flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-xs tabular-nums text-[#2C4035] px-1.5">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(2)))}
              className="w-8 h-7 rounded-lg flex items-center justify-center text-[#2C4035] hover:bg-[#F1F8F4] cursor-pointer"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Flow Canvas + Right Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 mt-6 items-start">
        <div className="bg-white rounded-2xl border border-[#DCE5DF] overflow-hidden">
          {/* Legend strip */}
          <div className="px-5 py-3 border-b border-[#EEF3F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#55695E]">
            <div className="flex flex-wrap items-center gap-5">
              <span className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#0F6E42] inline-block" /> Primary onboarding &amp; core
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#4E6B5C] inline-block" /> Auth &amp; recovery
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#175B70] inline-block" /> Bottom nav tabs
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 h-0.5 bg-[#9A4218] inline-block" /> Support &amp; resource deep links
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#7B8E83] tabular-nums">
              14 screens · {FLOW_EDGES.length} connections
            </span>
          </div>

          {/* Scrollable SVG Canvas */}
          <div className="overflow-x-auto studio-grid-bg p-4">
            <div
              className="origin-top-left transition-transform duration-200"
              style={{
                width: `${960 * zoom}px`,
                height: `${720 * zoom}px`,
              }}
            >
              <svg
                width="960"
                height="720"
                viewBox="0 0 960 720"
                style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
                role="img"
                aria-label="SafeZam interactive 14-screen user navigation map"
              >
                <defs>
                  {(['primary', 'auth', 'tab', 'support'] as const).map((k) => (
                    <marker
                      key={k}
                      id={`arrow-${k}`}
                      viewBox="0 0 10 10"
                      refX="8.5"
                      refY="5"
                      markerWidth="6.5"
                      markerHeight="6.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={EDGE_COLORS[k]} />
                    </marker>
                  ))}
                </defs>

                {/* Horizontal Swimlane bands */}
                {[
                  { y: 40, h: 138, label: '01. Entry & Onboarding' },
                  { y: 210, h: 138, label: '02. Authentication & Privacy' },
                  { y: 386, h: 138, label: '03. Core Dashboard Hub' },
                  { y: 560, h: 138, label: '04. Awareness, Prevention & Zamfara Care Modules' },
                ].map((lane) => (
                  <g key={lane.label}>
                    <rect
                      x="18"
                      y={lane.y}
                      width="924"
                      height={lane.h}
                      rx="16"
                      fill="#FFFFFF"
                      fillOpacity="0.62"
                      stroke="#DCE5DF"
                      strokeDasharray="5 5"
                    />
                    <text
                      x="34"
                      y={lane.y + 22}
                      fontSize="10.5"
                      fontWeight="600"
                      fill="#55695E"
                      fontFamily="Poppins, sans-serif"
                    >
                      {lane.label}
                    </text>
                  </g>
                ))}

                {/* Edges */}
                {visibleEdges.map((edge, idx) => {
                  const { d, lx, ly } = computeEdgePath(edge.from, edge.to);
                  const isConnected =
                    edge.from === selectedScreen || edge.to === selectedScreen;
                  const stroke = EDGE_COLORS[edge.kind];
                  return (
                    <g key={idx} opacity={isConnected ? 1 : 0.24}>
                      <path
                        d={d}
                        fill="none"
                        stroke={stroke}
                        strokeWidth={isConnected ? 2.2 : 1.4}
                        strokeDasharray={edge.kind === 'support' ? '5 3' : undefined}
                        markerEnd={`url(#arrow-${edge.kind})`}
                      />
                      {isConnected && (
                        <g transform={`translate(${lx}, ${ly})`}>
                          <rect
                            x="-34"
                            y="-9"
                            width="68"
                            height="17"
                            rx="5"
                            fill="#FFFFFF"
                            stroke={stroke}
                            strokeWidth="1"
                          />
                          <text
                            x="0"
                            y="3"
                            textAnchor="middle"
                            fontSize="8.5"
                            fontWeight="500"
                            fill={stroke}
                            fontFamily="Poppins, sans-serif"
                          >
                            {edge.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Nodes */}
                {FLOW_NODES.map((node) => {
                  const meta = SCREEN_MAP[node.id];
                  const isSelected = node.id === selectedScreen;
                  const isNeighbor =
                    activeMeta.incoming.includes(node.id) ||
                    activeMeta.outgoing.includes(node.id);
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => onSelectScreen(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        width={NODE_W}
                        height={NODE_H}
                        rx="14"
                        fill={
                          isSelected
                            ? '#0F6E42'
                            : node.id === 'home'
                              ? '#F1F8F4'
                              : '#FFFFFF'
                        }
                        stroke={
                          isSelected
                            ? '#094A2C'
                            : isNeighbor
                              ? '#0F6E42'
                              : '#C7D4CC'
                        }
                        strokeWidth={isSelected ? 2.2 : isNeighbor ? 1.8 : 1.2}
                      />
                      <text
                        x="14"
                        y="22"
                        fontSize="9.5"
                        fontWeight="500"
                        fill={isSelected ? '#BEE9CF' : '#0F6E42'}
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {meta.code} · {meta.hasBottomNav ? 'BOTTOM NAV' : 'FULL SCREEN'}
                      </text>
                      <text
                        x="14"
                        y="42"
                        fontSize="12"
                        fontWeight="600"
                        fill={isSelected ? '#FFFFFF' : '#102018'}
                        fontFamily="Poppins, sans-serif"
                      >
                        {meta.shortTitle}
                      </text>
                      <text
                        x="14"
                        y="59"
                        fontSize="9.5"
                        fill={isSelected ? '#DDF3E6' : '#55695E'}
                        fontFamily="Poppins, sans-serif"
                      >
                        {meta.incoming.length} in · {meta.outgoing.length} out
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Selected Node Inspector */}
        <aside className="bg-white rounded-2xl border border-[#DCE5DF] p-5 space-y-5">
          <div>
            <p className="font-mono text-xs text-[#0F6E42] font-medium">
              Screen {activeMeta.code} · {activeMeta.group}
            </p>
            <h2 className="text-lg font-bold text-[#102018] mt-1 leading-snug">
              {activeMeta.title}
            </h2>
            <p className="text-xs text-[#55695E] leading-relaxed mt-2">
              {activeMeta.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenInPrototype(activeMeta.id)}
            className="w-full h-11 rounded-xl bg-[#0F6E42] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#094A2C] transition-colors cursor-pointer"
          >
            <span>Open in Live Prototype</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          <div className="pt-4 border-t border-[#EEF3F0] space-y-3">
            <div>
              <p className="text-xs font-semibold text-[#102018] mb-1.5">
                Incoming routes ({activeMeta.incoming.length})
              </p>
              {activeMeta.incoming.length === 0 ? (
                <p className="text-xs text-[#7B8E83]">App launch entry point</p>
              ) : (
                <div className="space-y-1">
                  {activeMeta.incoming.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectScreen(id)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[#2C4035] hover:bg-[#F1F8F4] flex items-center justify-between cursor-pointer"
                    >
                      <span>
                        <span className="font-mono text-[10px] text-[#0F6E42] mr-2">
                          {SCREEN_MAP[id].code}
                        </span>
                        {SCREEN_MAP[id].shortTitle}
                      </span>
                      <ArrowRight className="w-3 h-3 text-[#7B8E83]" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-[#102018] mb-1.5">
                Outgoing routes ({activeMeta.outgoing.length})
              </p>
              <div className="space-y-1">
                {activeMeta.outgoing.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectScreen(id)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[#2C4035] hover:bg-[#F1F8F4] flex items-center justify-between cursor-pointer"
                  >
                    <span>
                      <span className="font-mono text-[10px] text-[#0F6E42] mr-2">
                        {SCREEN_MAP[id].code}
                      </span>
                      {SCREEN_MAP[id].shortTitle}
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#0F6E42]" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EEF3F0] text-xs space-y-2">
            <div>
              <p className="font-semibold text-[#102018]">Zamfara State Context</p>
              <p className="text-[#55695E] leading-relaxed mt-0.5">{activeMeta.zamfaraContext}</p>
            </div>
            <div>
              <p className="font-semibold text-[#102018]">SDG 3 Alignment</p>
              <p className="text-[#55695E] leading-relaxed mt-0.5">{activeMeta.sdgNote}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
