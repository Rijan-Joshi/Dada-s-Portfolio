interface BlueprintArtworkProps {
  variant: 'gis-landfill' | 'topo-survey';
  title: string;
}

export function BlueprintArtwork({ variant, title }: BlueprintArtworkProps) {
  if (variant === 'gis-landfill') {
    return (
      <div
        className="relative w-full h-full bg-[#132234] text-[#E4EEF7] overflow-hidden select-none"
        role="img"
        aria-label={`FAHP and GIS multi-criteria suitability overlay schematic for ${title}`}
      >
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <pattern id="gis-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" stroke="rgba(180,210,240,0.08)" strokeWidth="0.7" />
            </pattern>
            <pattern id="suit-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(224,177,74,0.38)" strokeWidth="1.2" />
            </pattern>
          </defs>

          <rect width="640" height="400" fill="#132234" />
          <rect width="640" height="400" fill="url(#gis-grid)" />

          {/* Subtle stacked geospatial layer frames */}
          <path
            d="M 48 310 L 146 68 L 570 68 L 478 310 Z"
            fill="rgba(100,176,235,0.035)"
            stroke="rgba(158,202,238,0.18)"
            strokeWidth="1"
          />

          {/* Topographic / slope base curves */}
          <path
            d="M 32 238 C 120 198, 210 245, 312 184 C 414 123, 505 152, 620 108"
            stroke="rgba(180,210,240,0.22)"
            strokeWidth="1.1"
          />
          <path
            d="M 32 268 C 138 228, 224 272, 326 212 C 428 152, 514 176, 620 134"
            stroke="rgba(180,210,240,0.16)"
            strokeWidth="1"
          />
          <path
            d="M 32 298 C 150 260, 240 300, 342 242 C 444 184, 526 204, 620 162"
            stroke="rgba(180,210,240,0.11)"
            strokeWidth="0.9"
          />

          {/* Hydrological river corridor + buffer zone */}
          <path
            d="M 102 36 C 175 124, 152 214, 248 278 C 312 320, 388 314, 496 364"
            stroke="rgba(100,176,235,0.14)"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M 102 36 C 175 124, 152 214, 248 278 C 312 320, 388 314, 496 364"
            stroke="#64B0EB"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />

          {/* Road network / transport access */}
          <path
            d="M 24 148 L 288 122 L 488 214 L 622 204"
            stroke="rgba(228,238,247,0.52)"
            strokeWidth="1.5"
          />
          <path
            d="M 288 122 L 392 48"
            stroke="rgba(228,238,247,0.34)"
            strokeWidth="1.2"
          />

          {/* Multi-criteria suitability polygons (Low -> High) */}
          <polygon
            points="318,128 456,112 520,176 472,256 348,248 292,190"
            fill="rgba(100,176,235,0.08)"
            stroke="rgba(100,176,235,0.48)"
            strokeWidth="1.2"
            strokeDasharray="5 4"
          />
          <polygon
            points="356,144 446,136 488,182 448,228 372,222 336,184"
            fill="url(#suit-hatch)"
            stroke="#E0B14A"
            strokeWidth="1.6"
          />

          {/* Candidate MRF + landfill optimal node */}
          <circle cx="412" cy="182" r="24" stroke="rgba(224,177,74,0.35)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="412" cy="182" r="8" fill="#132234" stroke="#E0B14A" strokeWidth="2.2" />
          <circle cx="412" cy="182" r="2.5" fill="#E0B14A" />

          {/* Callout line */}
          <line x1="420" y1="176" x2="494" y2="108" stroke="#E0B14A" strokeWidth="1" />
          <text x="500" y="102" fill="#E8C675" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            MRF + SITE A
          </text>
          <text x="500" y="116" fill="rgba(228,238,247,0.68)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            HIGH SUITABILITY
          </text>

          {/* Criteria layer labels (left margin) */}
          <text x="40" y="54" fill="rgba(158,202,238,0.85)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            LAYER STACK · FAHP WEIGHTED OVERLAY
          </text>
          <text x="40" y="74" fill="rgba(228,238,247,0.58)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            01 ENVIRONMENTAL · 02 ECONOMIC · 03 SOCIAL
          </text>
          <text x="82" y="182" fill="rgba(100,176,235,0.82)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            HYDRO BUFFER
          </text>
          <text x="48" y="138" fill="rgba(228,238,247,0.72)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            ACCESS CORRIDOR
          </text>

          {/* North arrow */}
          <g transform="translate(592, 52)">
            <line x1="0" y1="18" x2="0" y2="-10" stroke="rgba(228,238,247,0.7)" strokeWidth="1.2" />
            <polygon points="0,-16 -4,-7 4,-7" fill="#E4EEF7" />
            <text x="-3.5" y="30" fill="rgba(228,238,247,0.7)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
              N
            </text>
          </g>

          {/* Bottom title block rule */}
          <line x1="40" y1="354" x2="600" y2="354" stroke="rgba(228,238,247,0.22)" strokeWidth="1" />
          <text x="40" y="373" fill="#9ECAEE" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            FAHP + GIS + MRF · MULTI-CRITERIA DECISION MODEL
          </text>
          <text x="518" y="373" fill="rgba(228,238,247,0.68)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            PLATE 01
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full bg-[#181A18] text-[#EBE8E0] overflow-hidden select-none"
      role="img"
      aria-label={`Topographic contour and total station traverse schematic for ${title}`}
    >
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id="topo-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" stroke="rgba(235,232,224,0.05)" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="640" height="400" fill="#181A18" />
        <rect width="640" height="400" fill="url(#topo-grid)" />

        {/* Concentric organic contour lines */}
        <path
          d="M 48 294 C 90 132, 232 60, 398 84 C 542 106, 610 184, 594 276 C 578 364, 412 346, 260 330 C 122 316, 36 338, 48 294 Z"
          stroke="rgba(235,232,224,0.14)"
          strokeWidth="1"
        />
        <path
          d="M 102 268 C 138 144, 256 88, 394 108 C 508 124, 562 186, 542 258 C 522 328, 384 308, 266 298 C 166 290, 88 310, 102 268 Z"
          stroke="rgba(235,232,224,0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M 156 244 C 186 152, 282 114, 388 130 C 474 144, 514 190, 494 244 C 474 294, 368 278, 282 272 C 210 266, 144 278, 156 244 Z"
          stroke="rgba(235,232,224,0.32)"
          strokeWidth="1.4"
        />
        <path
          d="M 218 222 C 240 162, 310 136, 384 150 C 440 160, 464 192, 448 228 C 430 264, 356 250, 298 246 C 254 242, 208 246, 218 222 Z"
          stroke="rgba(224,177,74,0.46)"
          strokeWidth="1.3"
        />
        <path
          d="M 282 204 C 296 172, 336 160, 380 168 C 408 174, 420 194, 408 214 C 396 232, 352 224, 318 222 C 296 220, 276 218, 282 204 Z"
          stroke="rgba(224,177,74,0.72)"
          strokeWidth="1.2"
        />

        {/* Contour elevation labels */}
        <text x="128" y="138" fill="rgba(235,232,224,0.48)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          1320m
        </text>
        <text x="200" y="148" fill="rgba(235,232,224,0.62)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          1330m
        </text>
        <text x="278" y="148" fill="rgba(224,177,74,0.88)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          1340m
        </text>

        {/* Radiating total station stadia sightlines from STN-A */}
        <line x1="168" y1="292" x2="346" y2="196" stroke="rgba(100,176,235,0.42)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="168" y1="292" x2="462" y2="218" stroke="rgba(100,176,235,0.32)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="168" y1="292" x2="294" y2="128" stroke="rgba(100,176,235,0.32)" strokeWidth="1" strokeDasharray="4 4" />

        {/* Closed traverse polygon */}
        <polygon
          points="168,292 294,128 462,218 346,306"
          stroke="#64B0EB"
          strokeWidth="1.6"
          fill="rgba(100,176,235,0.04)"
        />

        {/* Survey stations (triangle symbols) */}
        {[
          { x: 168, y: 292, label: 'STN-A (BM)' },
          { x: 294, y: 128, label: 'STN-B' },
          { x: 462, y: 218, label: 'STN-C' },
          { x: 346, y: 306, label: 'STN-D' },
        ].map((stn) => (
          <g key={stn.label} transform={`translate(${stn.x}, ${stn.y})`}>
            <polygon points="0,-7 -6.5,5 6.5,5" fill="#181A18" stroke="#E0B14A" strokeWidth="1.8" />
            <circle cx="0" cy="1" r="1.5" fill="#E0B14A" />
            <text
              x="10"
              y="4"
              fill="#EBE8E0"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
            >
              {stn.label}
            </text>
          </g>
        ))}

        {/* Peak benchmark crosshair */}
        <g transform="translate(346, 196)">
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#EBE8E0" strokeWidth="1" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#EBE8E0" strokeWidth="1" />
          <text x="10" y="-4" fill="rgba(235,232,224,0.85)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            RL 1348.2m
          </text>
        </g>

        {/* Top margin metadata */}
        <text x="40" y="54" fill="rgba(235,232,224,0.8)" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          CONTOUR &amp; TRAVERSE SHEET · FIELD TO AUTOCAD
        </text>
        <text x="40" y="72" fill="rgba(235,232,224,0.52)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
          TOTAL STATION · THEODOLITE · GPS
        </text>

        {/* North arrow */}
        <g transform="translate(592, 52)">
          <line x1="0" y1="18" x2="0" y2="-10" stroke="rgba(235,232,224,0.65)" strokeWidth="1.2" />
          <polygon points="0,-16 -4,-7 4,-7" fill="#EBE8E0" />
          <text x="-3.5" y="30" fill="rgba(235,232,224,0.65)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            N
          </text>
        </g>

        {/* Bottom title block rule */}
        <line x1="40" y1="354" x2="600" y2="354" stroke="rgba(235,232,224,0.22)" strokeWidth="1" />
        <text x="40" y="373" fill="#C9C5B9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          TOPOGRAPHIC SURVEY &amp; SITE ANALYSIS · CONTOUR INTERVAL 10m
        </text>
        <text x="518" y="373" fill="#C9C5B9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          PLATE 02
        </text>
      </svg>
    </div>
  );
}
