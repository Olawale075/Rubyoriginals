const line = { stroke: 'var(--s)', strokeWidth: 2, strokeLinejoin: 'round' }
const fold = { fill: 'none', stroke: 'var(--s)', strokeWidth: 2, strokeLinecap: 'round' }
const logo = (x, y, size) => ({
  x, y, fontSize: size, textAnchor: 'middle', fill: 'var(--p)',
  fontFamily: 'Anton,Impact,sans-serif', letterSpacing: 2,
})

export const Tshirt = () => (
  <>
    <path fill="var(--g)" {...line} d="M70 28Q100 46 130 28L178 52L190 104L156 114L153 98V176H47V98L44 114L10 104L22 52Z" />
    <path {...fold} d="M74 31Q100 54 126 31M47 167H153" />
    <text {...logo(100, 92, 26)}>RUBY</text>
  </>
)

export const Trousers = () => (
  <>
    <path fill="var(--g)" {...line} d="M58 18H142L168 184H114L100 78L86 184H32Z" />
    <path {...fold} d="M58 32H142M100 32V78M66 34Q68 56 52 60M134 34Q132 56 148 60" />
    <text {...logo(138, 120, 11)}>RUBY</text>
  </>
)

export const Cap = () => (
  <>
    <path fill="var(--g)" {...line} d="M36 126Q36 54 102 54Q164 54 164 126Z" />
    <path fill="var(--g)" {...line} d="M150 118Q190 122 194 142Q150 146 112 126Z" />
    <path {...fold} d="M102 54Q72 76 70 126M102 54Q132 76 132 124" />
    <circle fill="var(--g)" {...line} cx="102" cy="52" r="5" />
    <text {...logo(100, 108, 20)}>RUBY</text>
  </>
)

export const Hoodie = () => (
  <>
    <path fill="var(--g)" {...line} d="M68 46Q66 12 100 12Q134 12 132 46L166 62L192 160L164 168L150 108V182H50V108L36 168L8 160L34 62Z" />
    <path {...fold} d="M68 46Q100 82 132 46M90 66V96M110 66V96M68 146H132L142 172H58ZM50 172H150" />
    <text {...logo(100, 128, 22)}>RUBY</text>
  </>
)

export const Socks = () => (
  <>
    <path fill="var(--g)" {...line} d="M74 24H122V112Q122 130 108 142L76 170Q56 184 42 168Q30 152 48 138L74 116Z" />
    <path {...fold} d="M74 38H122M74 48H122" />
    <text {...logo(98, 84, 15)}>RUBY</text>
  </>
)

export const Bag = () => (
  <>
    <path {...fold} d="M70 76V52Q70 28 100 28Q130 28 130 52V76" />
    <path fill="var(--g)" {...line} d="M40 70H160L172 180H28Z" />
    <text {...logo(100, 136, 28)}>RUBY</text>
  </>
)

export const garments = { tshirt: Tshirt, trousers: Trousers, cap: Cap, hoodie: Hoodie, socks: Socks, bag: Bag }
