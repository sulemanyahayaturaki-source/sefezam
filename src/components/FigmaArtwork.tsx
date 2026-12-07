/**
 * Bespoke vector brand mark and line-art editorial illustrations faithfully
 * matching the user's 11-frame SafeZam Figma design screenshot.
 */

export function FigmaSafeZamLogo({
  size = 'md',
  showSubtitle = true,
  onDark = false,
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  onDark?: boolean;
}) {
  const iconPx = size === 'xs' ? 24 : size === 'sm' ? 40 : size === 'lg' ? 62 : 52;
  const titleCls =
    size === 'xs'
      ? 'text-[9px] font-bold leading-none mt-0.5'
      : size === 'sm'
        ? 'text-[14px] font-bold leading-none mt-1'
        : size === 'lg'
          ? 'text-[22px] font-bold leading-none mt-1.5'
          : 'text-[18px] font-bold leading-none mt-1';

  const primary = onDark ? '#14582C' : '#125B2D';
  const dark = onDark ? '#0B3E1E' : '#05432B';
  const bright = onDark ? '#2CA048' : '#288D3A';

  return (
    <div className="inline-flex flex-col items-center select-none text-center">
      <svg
        width={iconPx}
        height={iconPx}
        viewBox="0 0 64 64"
        fill="none"
        aria-label="SafeZam logo"
      >
        {/* Outer cradling twin leaf-hands */}
        <path
          d="M32 58C17 52 9 40 9 27C9 21 12 16 16 14C15 24 19 36 28 44C21 36 18 25 20 18C22 28 26 39 32 47C38 39 42 28 44 18C46 25 43 36 36 44C45 36 49 24 48 14C52 16 55 21 55 27C55 40 47 52 32 58Z"
          fill={dark}
        />
        {/* Inner protective shield */}
        <path
          d="M32 7L45 12.5V26.5C45 36.2 39.5 43.8 32 47C24.5 43.8 19 36.2 19 26.5V12.5L32 7Z"
          fill={primary}
        />
        {/* Inner crisp shield highlight */}
        <path
          d="M32 10.5L42 14.8V26.2C42 34 37.8 40.3 32 43C26.2 40.3 22 34 22 26.2V14.8L32 10.5Z"
          fill={bright}
        />
        {/* Small white medical cross */}
        <rect x="29.4" y="15.5" width="5.2" height="16" rx="1.4" fill="#FFFFFF" />
        <rect x="24" y="20.9" width="16" height="5.2" rx="1.4" fill="#FFFFFF" />
        {/* Tiny center protective sprout / heart dot */}
        <circle cx="32" cy="36" r="2.2" fill="#FFFFFF" />
        {/* Side accent leaves */}
        <path
          d="M17 44C12 40 10 34 11 29C14 33 17 38 17 44Z"
          fill={bright}
        />
        <path
          d="M47 44C52 40 54 34 53 29C50 33 47 38 47 44Z"
          fill={bright}
        />
      </svg>

      <span
        className={`${titleCls} tracking-tight`}
        style={{ color: onDark ? '#1A5E31' : '#05432B' }}
      >
        SafeZam
      </span>

      {showSubtitle && size !== 'xs' && (
        <span
          className="text-[7.5px] leading-[1.25] font-medium mt-0.5 max-w-[140px]"
          style={{ color: onDark ? '#CFE9D6' : '#395841' }}
        >
          Drug Abuse Prevention App
          <br />
          for Zamfara State
        </span>
      )}
    </div>
  );
}

/**
 * Exact dark olive-green top header wave bar shared across Frames 153, 152, 151, 150, 149.
 */
export function FigmaHeaderWaves() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 120"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <rect width="360" height="120" fill="#395841" />
      {/* Subtle diagonal soft emerald overlay */}
      <path
        d="M0 98 C 95 102, 185 88, 265 76 C 308 70, 336 62, 360 52 L 360 120 L 0 120 Z"
        fill="#2E6B3B"
        opacity="0.72"
      />
      {/* Vibrant curved green swoosh stripe visible at bottom-right of Figma headers */}
      <path
        d="M0 112 C 110 108, 195 104, 275 88 C 318 79, 342 74, 360 68 L 360 120 L 0 120 Z"
        fill="#288D3A"
      />
      <path
        d="M170 120 C 235 110, 300 94, 360 88 L 360 120 Z"
        fill="#1F7A31"
        opacity="0.65"
      />
    </svg>
  );
}

/**
 * Frame 5 (Onboarding 1): Green-and-ink Zamfara hills, trees, clouds & youths in park.
 */
export function Onboarding1HillsArt() {
  return (
    <svg viewBox="0 0 300 185" fill="none" className="w-full h-auto" aria-label="SafeZam community hills illustration">
      {/* Subtle clouds & sun arc */}
      <path d="M44 48C50 38 66 36 74 44C82 39 95 43 97 52H38C38 49 41 48 44 48Z" stroke="#4D6655" strokeWidth="1.2" fill="#F2FBF5" />
      <path d="M198 34C204 25 220 24 227 32C236 28 247 32 248 40H192C192 37 195 35 198 34Z" stroke="#4D6655" strokeWidth="1.2" fill="#F2FBF5" />
      <path d="M128 32C140 20 162 20 174 32" stroke="#9BE0B0" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Background mint hills */}
      <path d="M12 152C52 94 106 86 154 114C202 142 248 112 288 152Z" fill="#D2F6DC" />
      <path d="M24 152C76 110 132 106 186 128C226 144 260 126 286 152Z" fill="#A6E6B8" />
      <path d="M16 152C72 126 138 124 204 140C242 148 268 140 288 152Z" fill="#63C37F" />

      {/* Stylized leafy trees (left & right) */}
      <g>
        {/* Left big canopy */}
        <circle cx="72" cy="96" r="24" fill="#82D69B" />
        <circle cx="54" cy="108" r="18" fill="#5BBF79" />
        <circle cx="92" cy="106" r="16" fill="#A2E4B5" />
        <path d="M72 146V94M72 114L58 104M72 108L88 100" stroke="#182B1E" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="72" cy="96" r="24" stroke="#182B1E" strokeWidth="1.1" strokeDasharray="18 6" opacity="0.5" />

        {/* Right big canopy */}
        <circle cx="230" cy="86" r="27" fill="#68C884" />
        <circle cx="206" cy="98" r="18" fill="#9AE2AF" />
        <circle cx="250" cy="104" r="16" fill="#46A964" />
        <path d="M230 148V88M230 112L212 102M230 105L247 98" stroke="#182B1E" strokeWidth="1.8" strokeLinecap="round" />

        {/* Center small hill trees */}
        <circle cx="145" cy="108" r="13" fill="#B6ECC6" stroke="#182B1E" strokeWidth="1" />
        <path d="M145 130V108" stroke="#182B1E" strokeWidth="1.3" />
      </g>

      {/* Stylized line-art hills arches */}
      <path d="M28 84Q75 56 122 86" stroke="#2D4A36" strokeWidth="1.1" fill="none" opacity="0.55" />
      <path d="M135 80Q172 60 202 74" stroke="#2D4A36" strokeWidth="1.1" fill="none" opacity="0.55" />

      {/* Four cheerful small youth figures walking on bright green grass */}
      {[
        { x: 112, shirt: '#30683E', h: 28 },
        { x: 138, shirt: '#1E8738', h: 31 },
        { x: 164, shirt: '#30683E', h: 29 },
        { x: 188, shirt: '#288D3A', h: 27 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.x}, ${149 - p.h})`}>
          <circle cx="0" cy="0" r="4.3" fill="#182B1E" />
          <path d="M-5 15L-3.5 6H3.5L5 15H-5Z" fill={p.shirt} stroke="#182B1E" strokeWidth="1.1" />
          <path d="M-2.5 15V26M2.5 15V26" stroke="#182B1E" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M-4 8L-9 13M4 8L9 11" stroke="#182B1E" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      ))}

      {/* Foreground dark & emerald bushes */}
      <path
        d="M22 152C22 142 32 138 40 144C45 134 62 135 66 146C72 140 84 143 86 152Z"
        fill="#1F4A2B"
      />
      <path
        d="M214 152C217 142 229 140 236 146C242 136 258 137 263 146C271 141 280 144 282 152Z"
        fill="#1F4A2B"
      />
      {/* Clean ground baseline */}
      <line x1="16" y1="152" x2="286" y2="152" stroke="#182B1E" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="56" y1="160" x2="244" y2="160" stroke="#9BE0B0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Frame 6 (Onboarding 2): Student with laptop & floating green globe/science/learning icons.
 */
export function Onboarding2LaptopArt() {
  return (
    <svg viewBox="0 0 300 190" fill="none" className="w-full h-auto" aria-label="Learn and prevent education illustration">
      {/* Dashed orbit swirl */}
      <path
        d="M54 114C34 74 74 32 138 36C208 40 264 62 254 106"
        stroke="#8FA596"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />

      {/* Green globe top center-left */}
      <g transform="translate(122, 62)">
        <circle cx="0" cy="0" r="24" fill="#9BE5B2" stroke="#15241A" strokeWidth="1.6" />
        <ellipse cx="0" cy="0" rx="11" ry="24" stroke="#15241A" strokeWidth="1.1" />
        <line x1="-24" y1="0" x2="24" y2="0" stroke="#15241A" strokeWidth="1.1" />
        <path d="M-19 -12H19M-19 12H19" stroke="#15241A" strokeWidth="0.9" opacity="0.7" />
        <path d="M-8 -10C-2 -14 8 -8 6 2C2 8 -6 4 -8 -10Z" fill="#2E8B47" opacity="0.6" />
      </g>

      {/* Atom orbital left */}
      <g transform="translate(66, 98)">
        <ellipse cx="0" cy="0" rx="14" ry="5" stroke="#15241A" strokeWidth="1.1" transform="rotate(30)" />
        <ellipse cx="0" cy="0" rx="14" ry="5" stroke="#15241A" strokeWidth="1.1" transform="rotate(-30)" />
        <circle cx="0" cy="0" r="3" fill="#288D3A" />
      </g>

      {/* Lightbulb top left */}
      <g transform="translate(80, 48)">
        <circle cx="0" cy="0" r="8" fill="#D2F6DC" stroke="#15241A" strokeWidth="1.2" />
        <rect x="-3" y="7" width="6" height="4" rx="1" fill="#15241A" />
        <path d="M0 -13V-11M11 0H13M-13 0H-11M8 -8L10 -10M-8 -8L-10 -10" stroke="#288D3A" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Ringed planet top right */}
      <g transform="translate(212, 56)">
        <circle cx="0" cy="0" r="10" fill="#E4F7EA" stroke="#15241A" strokeWidth="1.2" />
        <ellipse cx="0" cy="1" rx="19" ry="5" stroke="#15241A" strokeWidth="1.2" transform="rotate(-18)" />
      </g>

      {/* Floating sparkles/stars & math pluses */}
      <path d="M168 38V46M164 42H172" stroke="#288D3A" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="182" cy="70" r="3" fill="#288D3A" />
      <circle cx="52" cy="68" r="2.5" stroke="#15241A" strokeWidth="1.2" />

      {/* Ground mat / cushion */}
      <ellipse cx="152" cy="164" rx="108" ry="12" fill="#D9F5E1" />

      {/* Student lying / seated leaning forward reading laptop */}
      {/* Head & hair */}
      <circle cx="204" cy="108" r="15" fill="#F4EFEA" stroke="#15241A" strokeWidth="1.8" />
      <path
        d="M190 106C191 93 206 89 216 95C222 100 221 112 216 115C214 106 206 101 190 106Z"
        fill="#15241A"
      />
      <circle cx="198" cy="110" r="1.4" fill="#15241A" />
      <path d="M196 115C198 117 202 117 204 115" stroke="#15241A" strokeWidth="1.2" strokeLinecap="round" />

      {/* Dark shirt torso */}
      <path
        d="M188 122C174 128 166 142 162 158H236C234 138 224 124 209 121Z"
        fill="#1A261E"
      />
      {/* Arms typing */}
      <path
        d="M188 134L162 146L144 146"
        stroke="#F4EFEA"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M188 134L162 146L144 146"
        stroke="#15241A"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Open bright green laptop / book */}
      <path d="M98 118L142 126L150 156H112L98 118Z" fill="#63C37F" stroke="#15241A" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="112" y1="156" x2="176" y2="156" stroke="#15241A" strokeWidth="3.2" strokeLinecap="round" />
      {/* Tiny screen lines */}
      <path d="M111 130L135 134M114 138L137 142" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

      {/* Stack of books on far left */}
      <rect x="64" y="146" width="38" height="10" rx="2" fill="#A6E6B8" stroke="#15241A" strokeWidth="1.4" />
      <rect x="68" y="137" width="34" height="9" rx="2" fill="#FFFFFF" stroke="#15241A" strokeWidth="1.4" />

      {/* Small potted leaf accent */}
      <path d="M242 156C240 144 248 135 256 138C254 148 248 154 242 156Z" fill="#288D3A" stroke="#15241A" strokeWidth="1.2" />
      <path d="M242 156C235 147 228 144 226 149C231 154 237 156 242 156Z" fill="#63C37F" stroke="#15241A" strokeWidth="1.2" />

      <line x1="42" y1="158" x2="262" y2="158" stroke="#15241A" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Frame 8 (Onboarding 3): Four cheerful standing youths in emerald green outfits.
 */
export function Onboarding3YouthGroupArt() {
  const people = [
    { x: 74, jacket: '#32964B', inner: '#FFFFFF', headY: 56, h: 108, hair: 'bun' },
    { x: 124, jacket: '#74D28E', inner: '#182B1E', headY: 48, h: 116, hair: 'short' },
    { x: 176, jacket: '#288D3A', inner: '#FFFFFF', headY: 50, h: 114, hair: 'hijab' },
    { x: 226, jacket: '#57C074', inner: '#FFFFFF', headY: 54, h: 110, hair: 'short' },
  ];

  return (
    <svg viewBox="0 0 300 185" fill="none" className="w-full h-auto" aria-label="Youth standing together for a drug-free Zamfara">
      {/* Subtle overhead stars */}
      {[122, 136, 150, 164, 178].map((sx, idx) => (
        <circle key={idx} cx={sx} cy="24" r={idx === 2 ? 3.2 : 2.3} fill="#74D28E" />
      ))}

      {/* Soft mint backing arch */}
      <ellipse cx="150" cy="116" rx="112" ry="52" fill="#ECFBF0" />

      {/* Four figures */}
      {people.map((p, idx) => (
        <g key={idx}>
          {/* Legs */}
          <rect x={p.x - 12} y="114" width="9" height="46" rx="4" fill="#18241C" />
          <rect x={p.x + 3} y="114" width="9" height="46" rx="4" fill="#18241C" />
          {/* Shoes */}
          <ellipse cx={p.x - 8} cy="161" rx="7" ry="3.2" fill="#101812" />
          <ellipse cx={p.x + 8} cy="161" rx="7" ry="3.2" fill="#101812" />

          {/* Blazer / Shirt torso */}
          <path
            d={`M${p.x - 19} 118L${p.x - 15} ${p.headY + 18}C${p.x - 12} ${p.headY + 13} ${p.x + 12} ${p.headY + 13} ${p.x + 15} ${p.headY + 18}L${p.x + 19} 118H${p.x - 19}Z`}
            fill={p.jacket}
            stroke="#15241A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Inner lapel / shirt V */}
          <path
            d={`M${p.x - 6} ${p.headY + 16}L${p.x} ${p.headY + 42}L${p.x + 6} ${p.headY + 16}Z`}
            fill={p.inner}
          />
          {/* Arms */}
          <path
            d={`M${p.x - 16} ${p.headY + 24}L${p.x - 24} ${p.headY + 50}`}
            stroke="#15241A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d={`M${p.x + 16} ${p.headY + 24}L${p.x + 24} ${idx === 1 ? p.headY + 8 : p.headY + 48}`}
            stroke="#15241A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Head */}
          {p.hair === 'hijab' && (
            <path
              d={`M${p.x - 15} ${p.headY + 14}C${p.x - 16} ${p.headY - 12} ${p.x + 16} ${p.headY - 12} ${p.x + 15} ${p.headY + 14}Z`}
              fill="#1E6B33"
              stroke="#15241A"
              strokeWidth="1.4"
            />
          )}
          <circle cx={p.x} cy={p.headY} r="11" fill="#F2EDE8" stroke="#15241A" strokeWidth="1.5" />
          {p.hair === 'short' && (
            <path
              d={`M${p.x - 11} ${p.headY - 2}C${p.x - 10} ${p.headY - 13} ${p.x + 10} ${p.headY - 13} ${p.x + 11} ${p.headY - 2}C${p.x + 4} ${p.headY - 6} ${p.x - 4} ${p.headY - 6} ${p.x - 11} ${p.headY - 2}Z`}
              fill="#15241A"
            />
          )}
          {p.hair === 'bun' && (
            <>
              <circle cx={p.x} cy={p.headY - 13} r="5.5" fill="#15241A" />
              <path
                d={`M${p.x - 11} ${p.headY - 1}C${p.x - 9} ${p.headY - 12} ${p.x + 9} ${p.headY - 12} ${p.x + 11} ${p.headY - 1}Z`}
                fill="#15241A"
              />
            </>
          )}
          {/* Eyes & warm smile */}
          <circle cx={p.x - 3.5} cy={p.headY} r="1.2" fill="#15241A" />
          <circle cx={p.x + 3.5} cy={p.headY} r="1.2" fill="#15241A" />
          <path
            d={`M${p.x - 3.5} ${p.headY + 4.5}Q${p.x} ${p.headY + 7.5} ${p.x + 3.5} ${p.headY + 4.5}`}
            stroke="#15241A"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Ground shadow bar */}
      <line x1="38" y1="164" x2="262" y2="164" stroke="#15241A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Frame 153 thumbnail: Caring hands cupping a green sprouting seedling in sunlit nature.
 */
export function SeedlingHandsThumb() {
  return (
    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full object-cover" aria-label="Sprouting green seedling in hands">
      <defs>
        <linearGradient id="sunBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1F4F2B" />
          <stop offset="55%" stopColor="#3B7A44" />
          <stop offset="100%" stopColor="#1B3C22" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill="url(#sunBg)" />
      <circle cx="76" cy="24" r="20" fill="#B8F1C5" opacity="0.22" />
      {/* Soil mound */}
      <ellipse cx="50" cy="74" rx="28" ry="12" fill="#4A3222" />
      {/* Cupped warm hands */}
      <path d="M12 66C20 68 32 76 48 80L46 92C28 89 16 83 8 76Z" fill="#B87E56" />
      <path d="M88 66C80 68 68 76 52 80L54 92C72 89 84 83 92 76Z" fill="#A56E48" />
      {/* Fresh bright green sprout */}
      <path d="M50 72V40" stroke="#7AE08F" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 52C36 52 28 42 30 31C41 31 48 39 50 52Z" fill="#7AE08F" />
      <path d="M50 46C64 46 72 36 70 25C59 25 52 33 50 46Z" fill="#B6F4C3" />
      <path d="M35 37L48 49M65 31L52 43" stroke="#287639" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Frame 152 (Learn & Prevent): Drug Abuse 101 editorial brain & person illustration.
 */
export function DrugAbuse101Art() {
  return (
    <svg viewBox="0 0 130 140" fill="none" className="w-full h-full" aria-label="Drug Abuse 101 brain health illustration">
      {/* Large pale thought circle with stylized brain/mind */}
      <circle cx="52" cy="48" r="34" fill="#FFFFFF" stroke="#182B1E" strokeWidth="1.4" />
      {/* Brain lobes */}
      <path
        d="M52 28C41 28 34 36 36 46C32 50 35 60 44 62C47 64 52 63 52 59V28Z"
        fill="#A4E6B6"
        stroke="#182B1E"
        strokeWidth="1.2"
      />
      <path
        d="M52 28C63 28 70 36 68 46C72 50 69 60 60 62C57 64 52 63 52 59V28Z"
        fill="#66C882"
        stroke="#182B1E"
        strokeWidth="1.2"
      />
      <path d="M43 38C46 41 44 46 41 48M61 38C58 41 60 46 63 48" stroke="#182B1E" strokeWidth="1.1" strokeLinecap="round" />
      {/* Tiny leaf icon above */}
      <circle cx="94" cy="24" r="7" fill="#9BE5B2" stroke="#182B1E" strokeWidth="1.1" />
      <path d="M91 24L93.5 26.5L97.5 21.5" stroke="#182B1E" strokeWidth="1.3" strokeLinecap="round" />

      {/* Standing person on right */}
      <circle cx="98" cy="58" r="11" fill="#FFFFFF" stroke="#182B1E" strokeWidth="1.5" />
      <path d="M88 56C89 46 105 44 109 53C103 52 94 52 88 56Z" fill="#182B1E" />
      <path d="M83 114L86 74C88 69 108 69 110 74L113 114H83Z" fill="#2CA048" stroke="#182B1E" strokeWidth="1.5" />
      {/* Arm pointing to brain */}
      <path d="M86 82L68 72" stroke="#182B1E" strokeWidth="2.2" strokeLinecap="round" />
      {/* Legs */}
      <rect x="89" y="114" width="7" height="22" rx="2" fill="#182B1E" />
      <rect x="100" y="114" width="7" height="22" rx="2" fill="#182B1E" />

      {/* Decorative bottom green plant */}
      <path d="M44 134C40 118 46 104 54 106C54 118 50 128 44 134Z" fill="#288D3A" stroke="#182B1E" strokeWidth="1.1" />
      <path d="M44 134C32 124 28 112 34 109C40 116 42 126 44 134Z" fill="#66C882" stroke="#182B1E" strokeWidth="1.1" />
      <line x1="20" y1="136" x2="122" y2="136" stroke="#182B1E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Frame 149 (Zamfara Resources): Stylized silhouette map of Zamfara State, Nigeria.
 */
export function ZamfaraStateMapSvg({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 92" fill="none" className={className} aria-label="Zamfara State map silhouette">
      <path
        d="M28 18L46 10L62 14L76 8L92 18L88 32L96 44L84 58L82 74L68 82L54 78L42 84L26 74L18 62L10 50L16 34L28 18Z"
        fill="#1E6032"
        stroke="#0F3A1D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Subtle internal LGA boundary hints */}
      <path
        d="M46 10L48 36L28 44M48 36L72 34L88 32M48 36L54 62L42 84M54 62L84 58M26 74L44 58L16 34"
        stroke="#C1F0CE"
        strokeWidth="1.1"
        opacity="0.7"
      />
      {/* Gusau capital dot */}
      <circle cx="62" cy="46" r="4" fill="#FFFFFF" />
      <circle cx="62" cy="46" r="2" fill="#288D3A" />
    </svg>
  );
}

/**
 * Frame 149 & 150: Stylized Gusau / Zamfara mosque dome & twin minaret silhouette.
 */
export function ZamfaraMosqueArt({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 84" fill="none" className={className} aria-label="Zamfara architectural landmark">
      {/* Left Minaret */}
      <rect x="14" y="26" width="10" height="48" fill="#E8F5EC" stroke="#182B1E" strokeWidth="1.4" />
      <path d="M14 26L19 13L24 26Z" fill="#288D3A" stroke="#182B1E" strokeWidth="1.3" />
      <line x1="19" y1="8" x2="19" y2="13" stroke="#182B1E" strokeWidth="1.3" />

      {/* Right Minaret */}
      <rect x="76" y="26" width="10" height="48" fill="#E8F5EC" stroke="#182B1E" strokeWidth="1.4" />
      <path d="M76 26L81 13L86 26Z" fill="#288D3A" stroke="#182B1E" strokeWidth="1.3" />
      <line x1="81" y1="8" x2="81" y2="13" stroke="#182B1E" strokeWidth="1.3" />

      {/* Central Dome */}
      <path
        d="M30 42C30 24 41 18 50 14C59 18 70 24 70 42Z"
        fill="#30683E"
        stroke="#182B1E"
        strokeWidth="1.5"
      />
      <line x1="50" y1="6" x2="50" y2="14" stroke="#182B1E" strokeWidth="1.4" />
      <circle cx="50" cy="6" r="2" fill="#288D3A" />

      {/* Main facade */}
      <rect x="24" y="42" width="52" height="32" fill="#FFFFFF" stroke="#182B1E" strokeWidth="1.5" />
      {/* Arches */}
      <path d="M42 74V57C42 52 58 52 58 57V74Z" fill="#30683E" />
      <path d="M29 74V62C29 58 37 58 37 62V74Z" fill="#9BE0B0" stroke="#182B1E" strokeWidth="1" />
      <path d="M63 74V62C63 58 71 58 71 62V74Z" fill="#9BE0B0" stroke="#182B1E" strokeWidth="1" />
      <line x1="8" y1="74" x2="92" y2="74" stroke="#182B1E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Multicolor Google G mark for Frame 18 "Continue With Google".
 */
export function GoogleGIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}
