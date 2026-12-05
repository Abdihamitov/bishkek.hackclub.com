export function MakerspaceArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 520"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Illustration of a warm pixel-art makerspace with a big window, work desks, monitors, shelves, plants and a Hack Club flag."
    >
      <defs>
        <pattern id="makerspace-floor" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill="#c97b4a" />
          <rect width="28" height="28" fill="#b86a3e" />
          <rect x="28" y="28" width="28" height="28" fill="#b86a3e" />
          <rect width="56" height="6" fill="#8d4a2c" opacity=".35" />
        </pattern>
        <pattern id="pegboard-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#dfc59d" />
          <rect x="6" y="6" width="4" height="4" fill="#a8835a" />
        </pattern>
      </defs>

      <rect width="800" height="520" fill="#f3dfbc" />
      <rect width="800" height="30" fill="#e4c9a0" />
      <rect y="396" width="800" height="124" fill="url(#makerspace-floor)" />
      <rect y="392" width="800" height="6" fill="#17171d" />

      {/* Window */}
      <rect x="506" y="52" width="246" height="218" fill="#17171d" />
      <rect x="514" y="60" width="230" height="202" fill="#8ed2f2" />
      <rect x="514" y="60" width="230" height="110" fill="#6ec0e8" />
      <rect x="562" y="66" width="40" height="40" fill="#f1c40f" />
      <rect x="554" y="80" width="8" height="20" fill="#f1c40f" />
      <rect x="602" y="80" width="8" height="20" fill="#f1c40f" />
      <rect x="570" y="58" width="24" height="8" fill="#f1c40f" />
      <rect x="540" y="96" width="58" height="12" fill="#fff6eb" />
      <rect x="548" y="88" width="28" height="8" fill="#fff6eb" />
      <rect x="600" y="108" width="38" height="10" fill="#fff6eb" opacity=".8" />
      <path
        d="M514 184h32v-24h44v-18h46v20h34v-16h34v18h40v20h-230Z"
        fill="#4b3d6e"
      />
      <path d="M590 142h46v14h-12v12h-11v-12h-11v12h-12Z" fill="#c9bce8" />
      <path d="M514 208h28v-16h38v10h38v-12h46v18h80v36H514Z" fill="#2f7a5b" />
      <rect x="514" y="240" width="230" height="22" fill="#33d6a6" opacity=".6" />
      <rect x="626" y="60" width="6" height="202" fill="#17171d" />
      <rect x="514" y="154" width="230" height="6" fill="#17171d" />
      <rect x="498" y="264" width="262" height="10" fill="#17171d" />
      <rect x="526" y="274" width="190" height="6" fill="#a8835a" />

      {/* Flag */}
      <rect x="70" y="54" width="6" height="178" fill="#17171d" />
      <rect x="76" y="58" width="118" height="72" fill="#ec3750" />
      <rect x="76" y="58" width="118" height="8" fill="#ff8c37" />
      <rect x="76" y="122" width="118" height="8" fill="#bd2038" />
      <text
        x="135"
        y="103"
        textAnchor="middle"
        fontFamily="'Pixelify Sans', monospace"
        fontSize="25"
        fontWeight="700"
        fill="#fff6eb"
      >
        HACK CLUB
      </text>
      <text
        x="135"
        y="120"
        textAnchor="middle"
        fontFamily="'Pixelify Sans', monospace"
        fontSize="11"
        letterSpacing="2"
        fill="#fff6eb"
      >
        BISHKEK
      </text>

      {/* String lights */}
      <path d="M0 34h380" stroke="#17171d" strokeWidth="4" />
      <path d="M380 34h0" stroke="#17171d" strokeWidth="4" />
      {[38, 96, 154, 212, 270, 328].map((x, index) => (
        <g key={x}>
          <rect x={x} y="34" width="3" height="14" fill="#17171d" />
          <rect
            x={x - 4}
            y="48"
            width="11"
            height="14"
            fill={index % 2 === 0 ? '#f1c40f' : '#ff8c37'}
            className={index % 3 === 0 ? 'makerspace__bulb' : undefined}
          />
          <rect x={x - 2} y="50" width="3" height="4" fill="#fff6eb" opacity=".7" />
        </g>
      ))}

      {/* Pegboard / tool wall */}
      <rect x="270" y="72" width="166" height="104" fill="#a8835a" />
      <rect x="276" y="78" width="154" height="92" fill="url(#pegboard-dots)" />
      <rect x="288" y="92" width="8" height="30" fill="#17171d" />
      <rect x="282" y="92" width="20" height="7" fill="#5bc0de" />
      <rect x="320" y="104" width="6" height="44" fill="#6b3a2a" />
      <rect x="312" y="90" width="28" height="14" fill="#8492a6" />
      <rect x="330" y="94" width="4" height="4" fill="#fff6eb" opacity=".5" />
      <rect x="360" y="90" width="3" height="52" fill="#17171d" />
      <rect x="352" y="102" width="20" height="8" fill="#ec3750" />
      <rect x="372" y="110" width="6" height="6" fill="#ec3750" />
      <rect x="392" y="92" width="26" height="8" fill="#f1c40f" />
      <rect x="392" y="100" width="10" height="34" fill="#f1c40f" />
      <rect x="392" y="108" width="26" height="6" fill="#f1c40f" />
      <rect x="392" y="126" width="26" height="6" fill="#f1c40f" />

      {/* Shelf with boxes */}
      <rect x="42" y="252" width="182" height="10" fill="#17171d" />
      <rect x="50" y="214" width="42" height="38" fill="#ff8c37" />
      <rect x="50" y="214" width="42" height="6" fill="#f1c40f" />
      <rect x="58" y="228" width="24" height="4" fill="#17171d" opacity=".3" />
      <rect x="100" y="226" width="32" height="26" fill="#5bc0de" />
      <rect x="100" y="226" width="32" height="5" fill="#338eda" />
      <rect x="140" y="206" width="28" height="46" fill="#33d6a6" />
      <rect x="140" y="206" width="28" height="5" fill="#1f9f79" />
      <rect x="174" y="232" width="40" height="20" fill="#a633d6" />
      <rect x="174" y="232" width="40" height="4" fill="#7d1fa6" />
      <rect x="58" y="240" width="66" height="18" fill="#a8835a" />
      <rect x="40" y="184" width="184" height="8" fill="#17171d" />
      <rect x="52" y="150" width="26" height="34" fill="#f1c40f" />
      <rect x="52" y="150" width="26" height="4" fill="#c99a09" />
      <rect x="86" y="160" width="20" height="24" fill="#ec3750" />
      <rect x="114" y="144" width="34" height="40" fill="#338eda" />
      <rect x="114" y="144" width="34" height="5" fill="#1f6bb5" />
      <rect x="156" y="158" width="42" height="26" fill="#ff8c37" />
      <rect x="156" y="158" width="42" height="4" fill="#d96b1f" />
      <rect x="184" y="208" width="30" height="44" fill="#f3dfbc" />
      <rect x="188" y="214" width="22" height="20" fill="#33d6a6" />
      <rect x="192" y="218" width="14" height="12" fill="#1f9f79" />
      <rect x="196" y="222" width="6" height="4" fill="#fff6eb" />

      {/* Plant left */}
      <rect x="188" y="336" width="40" height="42" fill="#c97b4a" />
      <rect x="188" y="336" width="40" height="7" fill="#8d4a2c" />
      <rect x="196" y="308" width="6" height="30" fill="#2f7a5b" />
      <rect x="204" y="292" width="10" height="24" fill="#33d6a6" />
      <rect x="214" y="304" width="12" height="20" fill="#2f7a5b" />
      <rect x="182" y="314" width="16" height="12" fill="#33d6a6" />
      <rect x="202" y="298" width="6" height="6" fill="#9df0d1" />

      {/* Desk */}
      <rect x="236" y="332" width="360" height="18" fill="#8d4a2c" />
      <rect x="236" y="326" width="360" height="8" fill="#b86a3e" />
      <rect x="248" y="350" width="12" height="104" fill="#6b3a2a" />
      <rect x="572" y="350" width="12" height="104" fill="#6b3a2a" />
      <rect x="248" y="400" width="336" height="8" fill="#6b3a2a" />
      <rect x="252" y="438" width="328" height="10" fill="#17171d" opacity=".18" />

      {/* Left monitor */}
      <rect x="266" y="244" width="112" height="78" fill="#17171d" />
      <rect x="272" y="250" width="100" height="62" fill="#2a2142" />
      <rect x="280" y="258" width="34" height="4" fill="#33d6a6" />
      <rect x="280" y="266" width="58" height="4" fill="#5bc0de" />
      <rect x="280" y="274" width="44" height="4" fill="#f1c40f" />
      <rect x="280" y="282" width="66" height="4" fill="#ec3750" />
      <rect x="280" y="290" width="26" height="4" fill="#a633d6" />
      <rect x="330" y="294" width="4" height="10" fill="#fff6eb" className="makerspace__cursor" />
      <rect x="306" y="322" width="32" height="10" fill="#17171d" />
      <rect x="290" y="332" width="64" height="5" fill="#17171d" opacity=".5" />

      {/* Right monitor */}
      <rect x="396" y="252" width="96" height="74" fill="#17171d" />
      <rect x="402" y="258" width="84" height="58" fill="#8ed2f2" />
      <rect x="402" y="304" width="84" height="12" fill="#33d6a6" />
      <rect x="402" y="258" width="84" height="8" fill="#ec3750" />
      <rect x="414" y="272" width="8" height="8" fill="#f1c40f" />
      <rect x="430" y="272" width="8" height="8" fill="#f1c40f" />
      <rect x="446" y="272" width="8" height="8" fill="#f1c40f" />
      <rect x="462" y="272" width="8" height="8" fill="#f1c40f" />
      <rect x="414" y="288" width="8" height="8" fill="#f1c40f" />
      <rect x="430" y="288" width="8" height="8" fill="#f1c40f" />
      <rect x="446" y="288" width="8" height="8" fill="#ff8c37" />
      <rect x="462" y="288" width="8" height="8" fill="#f1c40f" />
      <rect x="432" y="322" width="24" height="10" fill="#17171d" />
      <rect x="418" y="332" width="52" height="5" fill="#17171d" opacity=".5" />

      {/* Keyboard and mouse */}
      <rect x="286" y="344" width="86" height="16" fill="#dfc59d" />
      <rect x="286" y="344" width="86" height="4" fill="#a8835a" />
      <rect x="414" y="346" width="20" height="12" fill="#dfc59d" />
      <rect x="414" y="346" width="20" height="3" fill="#a8835a" />

      {/* Mug, notebook, robot */}
      <rect x="378" y="306" width="14" height="18" fill="#ec3750" />
      <rect x="392" y="310" width="5" height="8" fill="#ec3750" />
      <rect x="378" y="306" width="14" height="4" fill="#fff6eb" />
      <rect x="346" y="322" width="34" height="4" fill="#fff6eb" />
      <rect x="500" y="314" width="28" height="12" fill="#fff6eb" />
      <rect x="504" y="306" width="20" height="8" fill="#f1c40f" />
      <rect x="508" y="310" width="4" height="4" fill="#17171d" />
      <rect x="518" y="310" width="4" height="4" fill="#17171d" />
      <rect x="508" y="302" width="3" height="4" fill="#17171d" />
      <rect x="522" y="302" width="3" height="4" fill="#17171d" />
      <rect x="500" y="326" width="6" height="8" fill="#17171d" />
      <rect x="522" y="326" width="6" height="8" fill="#17171d" />

      {/* Stool / chair */}
      <rect x="480" y="352" width="70" height="10" fill="#ec3750" />
      <rect x="488" y="362" width="8" height="56" fill="#17171d" />
      <rect x="534" y="362" width="8" height="56" fill="#17171d" />
      <rect x="480" y="418" width="70" height="6" fill="#17171d" />
      <rect x="484" y="424" width="8" height="30" fill="#bd2038" />
      <rect x="538" y="424" width="8" height="30" fill="#bd2038" />

      {/* Cardboard boxes right */}
      <rect x="662" y="300" width="58" height="54" fill="#d2a56d" />
      <rect x="662" y="300" width="58" height="7" fill="#a8835a" />
      <rect x="684" y="300" width="12" height="54" fill="#b98b53" />
      <rect x="674" y="318" width="32" height="5" fill="#17171d" opacity=".28" />
      <rect x="714" y="326" width="38" height="38" fill="#e8c190" />
      <rect x="714" y="326" width="38" height="5" fill="#a8835a" />
      <rect x="728" y="326" width="10" height="38" fill="#c99a63" />
      <rect x="690" y="274" width="34" height="26" fill="#f1c40f" />
      <rect x="690" y="274" width="34" height="5" fill="#c99a09" />
      <rect x="704" y="274" width="6" height="26" fill="#c99a09" />

      {/* Right plant */}
      <rect x="748" y="362" width="34" height="34" fill="#c97b4a" />
      <rect x="748" y="362" width="34" height="6" fill="#8d4a2c" />
      <rect x="760" y="334" width="6" height="28" fill="#2f7a5b" />
      <rect x="746" y="330" width="14" height="18" fill="#33d6a6" />
      <rect x="768" y="340" width="16" height="14" fill="#2f7a5b" />
      <rect x="756" y="320" width="10" height="14" fill="#9df0d1" />

      {/* Rug */}
      <rect x="268" y="452" width="292" height="34" fill="#4b3d6e" />
      <rect x="268" y="452" width="292" height="5" fill="#8c7bb8" />
      <rect x="292" y="462" width="244" height="4" fill="#ec3750" />
      <rect x="292" y="474" width="244" height="4" fill="#ec3750" />

      {/* Power strip and cables */}
      <rect x="470" y="366" width="44" height="10" fill="#17171d" />
      <rect x="476" y="368" width="4" height="4" fill="#f1c40f" />
      <rect x="484" y="368" width="4" height="4" fill="#f1c40f" />
      <rect x="492" y="368" width="4" height="4" fill="#f1c40f" />
      <path d="M492 376v22h-28v12" fill="none" stroke="#17171d" strokeWidth="3" />
      <path d="M314 376v28h-38" fill="none" stroke="#17171d" strokeWidth="3" />
    </svg>
  )
}