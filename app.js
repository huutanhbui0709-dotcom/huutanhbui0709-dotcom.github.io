const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------------------
// Data sourced from Bui Huu Tanh (Ryan)'s CV & GitHub Repositories
// ---------------------------------------------------------------------------
const PROJECTS = [
  {
    id: 'RTMeeting',
    badge: 'AI / MEETING',
    title: 'RTMeeting (Sổ Họp)',
    subtitle: 'Meeting Recorder & AI Minutes',
    summary:
      'Windows tray meeting recorder that detects calls, captures mic & system audio separately, then transcribes Vietnamese-English speech and extracts decisions, action items and owners — stored and shared on Cloudflare.',
    tech: ['C#', '.NET / WPF', 'TypeScript', 'Cloudflare'],
    features: [
      'Silence-aware 5-minute chunking with live AI transcription and resumable R2 multipart upload for 1-3 hour meetings',
      'Multi-engine STT (Gemini, Whisper, offline Gipformer) with timestamp-grounded summaries, decisions and action items',
      'Google sign-in, per-meeting owner/editor/viewer sharing, synced dual-channel playback and Word/PDF export',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/RTMeeting',
    liveUrl: 'https://rtmeeting.samnach52.workers.dev',
  },
  {
    id: 'RTEditV',
    badge: 'AI / VIDEO',
    title: 'RTEditV',
    subtitle: 'Video Editor & Speaker Separation',
    summary:
      'Client-first CapCut-style video editor & Vietnamese 3-AI speaker diarization studio built with WebCodecs, Mediabunny, Cloudflare Workers/D1/R2, and Kaggle ONNX.',
    tech: ['TypeScript', 'React', 'WebCodecs', 'Cloudflare'],
    features: [
      'Streaming MP4 edit & direct-to-disk export with stream-copy and GPU bitrate budgeting',
      '3-AI consensus speaker diarization (pyannote, CAM++, ERes2Net) with locked-sync audio cuts',
      'Multi-account D1 & R2 project persistence with offline browser fallback and SRT/VTT export',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/RTEditV',
    liveUrl: 'https://rteditv.samnach52.workers.dev',
  },
  {
    id: 'vietvoice-ai-dubbing-',
    badge: 'AI / STUDIO',
    title: 'vietvoice-ai-dubbing-',
    subtitle: 'AI Text-to-Speech & Dubbing',
    summary:
      'Internal Vietnamese AI Text-to-Speech & Online Video Dubbing Studio with multi-model fallback, timeline editor, stickers, subtitles, and MP4/CapCut export.',
    tech: ['JavaScript', 'Python', 'Docker', 'PowerShell'],
    features: [
      'Multi-model TTS fallback for resilient Vietnamese voice generation',
      'Browser timeline editor with stickers and synchronized subtitles',
      'Automated MP4 & CapCut export workflows',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/vietvoice-ai-dubbing-',
    liveUrl: null,
  },
  {
    id: 'dms_tool_nvn',
    badge: 'ENTERPRISE OPS',
    title: 'dms_tool_nvn',
    subtitle: 'DMS Support Utility',
    summary:
      'Fast DMS search & call-detail helper built from real daily helpdesk triage to search distributor codes and highlight exact details cleanly.',
    tech: ['HTML5', 'JavaScript', 'Vercel'],
    features: [
      'Numeric Dist-code lookup with instant keyword filtering',
      'Exact-range highlighting of NPP names inside Call Details',
      'Deployed live on Vercel for zero-friction support team access',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/dms_tool_nvn',
    liveUrl: 'https://search-dms-tool.vercel.app',
  },
  {
    id: 'AI_CreatePPT',
    badge: 'AI WORKFLOW',
    title: 'AI_CreatePPT',
    subtitle: 'Automated Slide Builder',
    summary:
      'Automated PowerPoint presentation generator driven by structured AI workflow pipelines, turning outlines into ready-to-present decks.',
    tech: ['Python', 'JavaScript', 'CSS3', 'HTML5'],
    features: [
      'Workflow-driven automated PPTX generation pipeline',
      'Cuts manual slide formatting effort across recurring reports',
      'Clean web frontend paired with Python slide engine',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/AI_CreatePPT',
    liveUrl: null,
  },
  {
    id: 'cuahanghuutanh',
    badge: 'E-COMMERCE',
    title: 'cuahanghuutanh',
    subtitle: 'Production Web Store',
    summary:
      'Production e-commerce storefront for an electrical & plumbing store deployed live on Vercel with responsive catalog browsing and cart flow.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Vercel'],
    features: [
      'Responsive storefront engineered for desktop and mobile shoppers',
      'Environment configuration, custom routing & live Vercel hosting',
      'Organized product categories and fast client navigation',
    ],
    repoUrl: null,
    liveUrl: 'https://cuahanghuutanh.vercel.app',
  },
  {
    id: 'hamy_calendar',
    badge: 'WORKFORCE OPS',
    title: 'hamy_calendar',
    subtitle: 'Staff Shift Scheduler',
    summary:
      'Staff shift scheduling & workforce coordination web application built to organize weekly employee schedules cleanly on Vercel.',
    tech: ['HTML5', 'JavaScript', 'CSS3', 'Vercel'],
    features: [
      'Simple weekly shift assignment and staff schedule tracking',
      'Paired with distributor utility nhaphanphoihamy for store ops',
      'Fast static hosting with instant browser access',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/hamy_calendar',
    liveUrl: 'https://hamy-calendar.vercel.app',
  },
  {
    id: 'websitenoithat',
    badge: 'INTERIOR WEB',
    title: 'websitenoithat',
    subtitle: 'Interior Showcase',
    summary:
      'Modern apartment and interior showcase website deployed on Netlify with custom domain/DNS setup and responsive visual sections.',
    tech: ['HTML5', 'CSS3', 'Netlify'],
    features: [
      'Clean editorial layout tailored for apartment & interior showcases',
      'Live production hosting on Netlify with DNS setup',
      'Fast lightweight pages with optimized layout structure',
    ],
    repoUrl: 'https://github.com/huutanhbui0709-dotcom/websitenoithat',
    liveUrl: 'https://noithatvannghia.netlify.app',
  },
];

const CERTIFICATES = [
  {
    id: 'ctu-degree',
    issuer: 'CAN THO UNIVERSITY',
    title: 'B.E. Computer Networks & Data Communications',
    year: '2020 - 2024',
    summary: 'Bachelor of Engineering degree covering TCP/IP networking, DNS, DHCP, Linux & Windows administration, and distributed systems.',
  },
  {
    id: 'cusc-backend',
    issuer: 'CUSC — CAN THO UNIVERSITY',
    title: 'Back-End Programming Certificate',
    year: '2024',
    summary: 'Practical server-side development, MySQL/MongoDB database design, PHP & web application deployment.',
  },
  {
    id: 'cisco-cyber',
    issuer: 'CISCO NETWORKING ACADEMY',
    title: 'Introduction to Cybersecurity',
    year: '2023',
    summary: 'Security foundations, access control, incident hygiene, and safe network operations.',
  },
  {
    id: 'ctu-b1',
    issuer: 'CAN THO UNIVERSITY',
    title: 'English Certificate (B1 Level)',
    year: '2023',
    summary: 'Experienced communicating directly with international vendor teams in English and reading technical documentation.',
  },
];

const TECH_STACK = [
  {
    name: 'JavaScript',
    color: '#F7DF1E',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="3" fill="#18181B"/><path fill="#F7DF1E" d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>',
  },
  {
    name: 'Python',
    color: '#3776AB',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><defs><linearGradient id="pyGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#387EB8"/><stop offset="48%" stop-color="#387EB8"/><stop offset="52%" stop-color="#FFE052"/><stop offset="100%" stop-color="#FFC331"/></linearGradient></defs><path fill="url(#pyGrad)" d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/></svg>',
  },
  {
    name: 'PHP',
    color: '#777BB4',
    svg: '<svg width="44" height="44" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="5.5" fill="#FFFFFF"/><path fill="#777BB4" d="M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z"/></svg>',
  },
  {
    name: 'HTML5',
    color: '#E34F26',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><polygon points="4,3 20,3 18.5,19 12,21 5.5,19" fill="#FFFFFF"/><path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>',
  },
  {
    name: 'CSS3',
    color: '#1572B6',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><polygon points="4,3 20,3 18.5,19 12,21 5.5,19" fill="#FFFFFF"/><path fill="#1572B6" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z"/></svg>',
  },
  {
    name: 'Bootstrap',
    color: '#7952B3',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" fill="#FFFFFF"/><path fill="#7952B3" d="M11.77 11.24H9.956V8.202h2.152c1.17 0 1.834.522 1.834 1.466 0 1.008-.773 1.572-2.174 1.572zm.324 1.206H9.957v3.348h2.231c1.459 0 2.232-.585 2.232-1.685s-.795-1.663-2.326-1.663zM24 11.39v1.218c-1.128.108-1.817.944-2.226 2.268-.407 1.319-.463 2.937-.42 4.186.045 1.3-.968 2.5-2.337 2.5H4.985c-1.37 0-2.383-1.2-2.337-2.5.043-1.249-.013-2.867-.42-4.186-.41-1.324-1.1-2.16-2.228-2.268V11.39c1.128-.108 1.819-.944 2.227-2.268.408-1.319.464-2.937.42-4.186-.045-1.3.968-2.5 2.338-2.5h14.032c1.37 0 2.382 1.2 2.337 2.5-.043 1.249.013 2.867.42 4.186.409 1.324 1.098 2.16 2.226 2.268zm-7.927 2.817c0-1.354-.953-2.333-2.368-2.488v-.057c1.04-.169 1.856-1.135 1.856-2.213 0-1.537-1.213-2.538-3.062-2.538h-4.16v10.172h4.181c2.218 0 3.553-1.086 3.553-2.876z"/></svg>',
  },
  {
    name: 'MySQL',
    color: '#00758F',
    svg: '<svg width="44" height="44" viewBox="0 0 24 24"><path fill="#38BDF8" d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z"/></svg>',
  },
  {
    name: 'MongoDB',
    color: '#47A248',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><path fill="#47A248" d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"/></svg>',
  },
  {
    name: 'Node.js',
    color: '#5FA04E',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><path fill="#5FA04E" d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"/></svg>',
  },
  {
    name: 'Docker',
    color: '#2496ED',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><path fill="#2496ED" d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z"/></svg>',
  },
  {
    name: 'Vercel',
    color: '#F4F4F5',
    svg: '<svg width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#09090B" stroke="rgba(255,255,255,0.16)" stroke-width="1"/><path fill="#FFFFFF" transform="translate(4.8, 5.2) scale(0.6)" d="m12 1.608 12 20.784H0Z"/></svg>',
  },
  {
    name: 'Netlify',
    color: '#00C7B7',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><path fill="#00C7B7" d="M6.49 19.04h-.23L5.13 17.9v-.23l1.73-1.71h1.2l.15.15v1.2L6.5 19.04ZM5.13 6.31V6.1l1.13-1.13h.23L8.2 6.68v1.2l-.15.15h-1.2L5.13 6.31Zm9.96 9.09h-1.65l-.14-.13v-3.83c0-.68-.27-1.2-1.1-1.23-.42 0-.9 0-1.43.02l-.07.08v4.96l-.14.14H8.9l-.13-.14V8.73l.13-.14h3.7a2.6 2.6 0 0 1 2.61 2.6v4.08l-.13.14Zm-8.37-2.44H.14L0 12.82v-1.64l.14-.14h6.58l.14.14v1.64l-.14.14Zm17.14 0h-6.58l-.14-.14v-1.64l.14-.14h6.58l.14.14v1.64l-.14.14ZM11.05 6.55V1.64l.14-.14h1.65l.14.14v4.9l-.14.14h-1.65l-.14-.13Zm0 15.81v-4.9l.14-.14h1.65l.14.13v4.91l-.14.14h-1.65l-.14-.14Z"/></svg>',
  },
  {
    name: 'Git',
    color: '#F05032',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><path fill="#F05032" d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/></svg>',
  },
  {
    name: 'Linux',
    color: '#FCC624',
    svg: '<svg width="42" height="42" viewBox="0 0 24 24"><path fill="#FCC624" d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"/></svg>',
  },
  {
    name: 'SAP / DMS',
    color: '#0FAAFF',
    svg: '<svg width="44" height="44" viewBox="0 0 24 24"><polygon points="1.5,7.5 20.2,7.5 12.8,15.2 1.5,15.2" fill="#FFFFFF"/><path fill="#0FAAFF" d="M0 6.064v11.872h12.13L24 6.064zm3.264 2.208h.005c.863.001 1.915.245 2.676.633l-.82 1.43c-.835-.404-1.255-.442-1.73-.467-.708-.038-1.064.215-1.069.488-.007.332.669.633 1.305.838.964.306 2.19.715 2.377 1.9L7.77 8.437h2.046l2.064 5.576-.007-5.575h2.37c2.257 0 3.318.764 3.318 2.519 0 1.575-1.09 2.514-2.936 2.514h-.763l-.01 2.094-3.588-.003-.25-.908c-.37.122-.787.189-1.23.189-.456 0-.885-.071-1.263-.2l-.358.919-2 .006.09-.462c-.029.025-.057.05-.087.074-.535.43-1.208.629-2.037.644l-.213.002a5.075 5.075 0 0 1-2.581-.675l.73-1.448c.79.467 1.286.572 1.956.558.347-.007.598-.07.761-.239a.557.557 0 0 0 .156-.369c.007-.376-.53-.553-1.185-.756-.531-.164-1.135-.389-1.606-.735-.559-.41-.825-.924-.812-1.65a1.99 1.99 0 0 1 .566-1.377c.519-.537 1.357-.863 2.363-.863zm10.597 1.67v1.904h.521c.694 0 1.247-.23 1.248-.964 0-.709-.554-.94-1.248-.94zm-5.087.767l-.748 2.362c.223.085.481.133.757.133.268 0 .52-.047.742-.126l-.736-2.37z"/></svg>',
  },
];

// ---------------------------------------------------------------------------
// 1. Intro Splash Dismiss
// ---------------------------------------------------------------------------
const intro = document.getElementById('intro-overlay');
if (intro && !reducedMotion) {
  const dismiss = () => intro.classList.add('is-done');
  setTimeout(dismiss, 2100);
  intro.addEventListener('click', dismiss, { once: true });
} else if (intro) {
  intro.classList.add('is-done');
}

// ---------------------------------------------------------------------------
// 2. Typewriter Cycling in Hero
// ---------------------------------------------------------------------------
const twNode = document.getElementById('typewriter-text');
if (twNode) {
  const phrases = [
    'IT Helpdesk Specialist',
    'DMS / WMS / TMS & SAP Ops',
    'Automation Tool Builder',
    'Web Systems Deployer',
  ];
  if (!reducedMotion) {
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    const step = () => {
      const target = phrases[pIdx];
      if (deleting) {
        cIdx -= 1;
        twNode.textContent = target.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(step, 320);
          return;
        }
        setTimeout(step, 36);
      } else {
        cIdx += 1;
        twNode.textContent = target.slice(0, cIdx);
        if (cIdx >= target.length) {
          deleting = true;
          setTimeout(step, 1750);
          return;
        }
        setTimeout(step, 58);
      }
    };
    setTimeout(step, 2600);
  }
}

// ---------------------------------------------------------------------------
// 3. Draggable Physics 3D Lanyard ID Card (Hero Right)
// ---------------------------------------------------------------------------
const lanyardStage = document.getElementById('lanyard-stage');
const cardWrap = document.getElementById('lanyard-card-wrap');
const cardFace = document.getElementById('lanyard-card');
const strapBand = document.getElementById('strap-band');
const strapShadow = document.getElementById('strap-shadow');
const strapSeamL = document.getElementById('strap-seam-l');
const strapSeamR = document.getElementById('strap-seam-r');
const strapLabel = document.getElementById('strap-label');

if (lanyardStage && cardWrap && cardFace && !reducedMotion) {
  const isStacked = () => window.innerWidth <= 980;
  const anchorX = 180;
  const restTop = 164;

  let x = 0;
  let y = 0;
  let vx = 0;
  let vy = 0;
  let rotX = 0;
  let rotY = 0;
  let dragStart = null;
  let hover = false;
  let hoverNX = 0;
  let hoverNY = 0;

  cardWrap.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    cardWrap.setPointerCapture(e.pointerId);
    cardWrap.classList.add('is-dragging');
    dragStart = { px: e.clientX - x, py: e.clientY - y };
  });

  cardWrap.addEventListener('pointermove', (e) => {
    const rect = cardWrap.getBoundingClientRect();
    hoverNX = (e.clientX - rect.left) / rect.width - 0.5;
    hoverNY = (e.clientY - rect.top) / rect.height - 0.5;
    cardFace.style.setProperty('--sx', `${((hoverNX + 0.5) * 100).toFixed(0)}%`);
    cardFace.style.setProperty('--sy', `${((hoverNY + 0.5) * 100).toFixed(0)}%`);

    if (!dragStart) return;
    const nx = Math.max(-130, Math.min(130, e.clientX - dragStart.px));
    const ny = Math.max(-60, Math.min(115, e.clientY - dragStart.py));
    vx = (nx - x) * 0.45;
    vy = (ny - y) * 0.45;
    x = nx;
    y = ny;
  });

  const endDrag = () => {
    dragStart = null;
    cardWrap.classList.remove('is-dragging');
  };
  cardWrap.addEventListener('pointerup', endDrag);
  cardWrap.addEventListener('pointercancel', endDrag);
  cardWrap.addEventListener('pointerenter', () => { hover = true; });
  cardWrap.addEventListener('pointerleave', () => { hover = false; });

  const updateStrapLine = (el, x1, y1, x2, y2) => {
    if (!el) return;
    el.setAttribute('x1', x1.toFixed(1));
    el.setAttribute('y1', y1.toFixed(1));
    el.setAttribute('x2', x2.toFixed(1));
    el.setAttribute('y2', y2.toFixed(1));
  };

  const animateLanyard = (now) => {
    const t = now * 0.0011;
    if (!dragStart) {
      // Damped spring pendulum back to rest + subtle organic breeze
      const idleX = Math.sin(t) * 6;
      const idleY = Math.cos(t * 0.8) * 3;
      const fx = (idleX - x) * 0.075;
      const fy = (idleY - y) * 0.085;
      vx = (vx + fx) * 0.88;
      vy = (vy + fy) * 0.86;
      x += vx;
      y += vy;
    }

    const anchorY = isStacked() ? 8 : -48;
    const endX = anchorX + x;
    const endY = restTop + y - 22;
    const angleRad = Math.atan2(endX - anchorX, endY - anchorY);
    const swingDeg = -(angleRad * 180) / Math.PI * 0.85;

    const targetRotY = dragStart ? vx * 1.4 : hover ? hoverNX * 22 : Math.sin(t * 0.75) * 7;
    const targetRotX = dragStart ? -vy * 1.1 : hover ? -hoverNY * 16 : Math.cos(t * 0.65) * 4;
    rotX += (targetRotX - rotX) * 0.12;
    rotY += (targetRotY - rotY) * 0.12;

    cardWrap.style.transform =
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateZ(${swingDeg.toFixed(2)}deg)`;
    cardFace.style.transform =
      `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    updateStrapLine(strapBand, anchorX, anchorY, endX, endY);
    updateStrapLine(strapShadow, anchorX, anchorY, endX, endY);
    updateStrapLine(strapSeamL, anchorX - 11, anchorY, endX - 11, endY);
    updateStrapLine(strapSeamR, anchorX + 11, anchorY, endX + 11, endY);

    if (strapLabel) {
      const mx = (anchorX + endX) / 2;
      const my = (anchorY + endY) / 2;
      const deg = -90 + (angleRad * 180) / Math.PI;
      strapLabel.setAttribute('x', mx.toFixed(1));
      strapLabel.setAttribute('y', my.toFixed(1));
      strapLabel.setAttribute('transform', `rotate(${deg.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)})`);
    }

    requestAnimationFrame(animateLanyard);
  };
  requestAnimationFrame(animateLanyard);
}

// ---------------------------------------------------------------------------
// 4. Render Projects, Certificates, Tech Stack & Project Detail View
// ---------------------------------------------------------------------------
const projectsGrid = document.getElementById('projects-grid');
const certsGrid = document.getElementById('certs-grid');
const stackGrid = document.getElementById('stack-grid');
const showcaseMain = document.getElementById('showcase-main');
const detailView = document.getElementById('project-detail-view');
const detailContent = document.getElementById('detail-content');
const detailBackBtn = document.getElementById('detail-back-btn');

function renderProjects() {
  if (!projectsGrid) return;
  projectsGrid.innerHTML = PROJECTS.map(
    (p) => `
    <article class="proj-card tilt-3d">
      <div class="proj-thumb">
        <div class="thumb-top">
          <span>${p.badge}</span>
          <span class="thumb-badge ${p.liveUrl ? 'live' : ''}">${p.liveUrl ? 'LIVE DEMO' : 'GITHUB'}</span>
        </div>
        <div>
          <div class="thumb-title">${p.title}</div>
          <div class="thumb-sub">${p.subtitle}</div>
        </div>
      </div>
      <h3 class="proj-name">${p.title}</h3>
      <p class="proj-desc">${p.summary}</p>
      <div class="proj-footer">
        <span class="proj-status ${p.liveUrl ? 'live' : ''}">${p.liveUrl ? '&#x25CF; Live Available' : 'Source on GitHub'}</span>
        <button type="button" class="details-btn" data-project="${p.id}">Details &rarr;</button>
      </div>
    </article>`,
  ).join('');
}

function renderCertificates() {
  if (!certsGrid) return;
  certsGrid.innerHTML = CERTIFICATES.map(
    (c) => `
    <article class="cert-card tilt-3d" data-cert="${c.id}" tabindex="0" role="button" aria-label="View certificate ${c.title}">
      <div class="cert-preview">
        <div class="cert-issuer">${c.issuer}</div>
        <div class="cert-title-mini">${c.title}</div>
        <div class="cert-year-mini">Verified &bull; ${c.year}</div>
      </div>
      <div class="cert-label">${c.title}</div>
    </article>`,
  ).join('');
}

function renderStack() {
  if (!stackGrid) return;
  stackGrid.innerHTML = TECH_STACK.map(
    (t) => `
    <article class="tech-tile tilt-3d" style="--glow:${t.color}44">
      <div class="tech-icon-box" aria-hidden="true">${t.svg}</div>
      <span class="tech-name">${t.name}</span>
    </article>`,
  ).join('');
}

renderProjects();
renderCertificates();
renderStack();

// 3D Card Tilt across dynamic cards
if (!reducedMotion && !window.matchMedia('(hover: none)').matches) {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.tilt-3d');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg) translateZ(6px)`;
  });
  document.addEventListener(
    'pointerleave',
    (e) => {
      const card = e.target.closest?.('.tilt-3d');
      if (card) card.style.transform = '';
    },
    true,
  );
  document.querySelectorAll('.tilt-3d').forEach((card) => {
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

// Tabs & Jump Handlers
function activateTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const on = b.dataset.tab === tabName;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    const on = p.id === `panel-${tabName}`;
    p.classList.toggle('active', on);
    p.hidden = !on;
  });
  if (detailView && showcaseMain) {
    detailView.hidden = true;
    showcaseMain.hidden = false;
  }
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.jumpTab);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Project Detail View
function openProjectDetail(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p || !showcaseMain || !detailView || !detailContent) return;

  detailContent.innerHTML = `
    <div>
      <h2 class="detail-title">${p.title}</h2>
      <p class="detail-desc">${p.summary}</p>
      <div class="detail-kpis">
        <div class="detail-kpi-box">
          <span class="stat-icon">&lt;/&gt;</span>
          <div><div class="stat-num" style="font-size:20px">${p.tech.length}</div><div class="mono-eyebrow" style="font-size:10px">Technologies Used</div></div>
        </div>
        <div class="detail-kpi-box">
          <span class="stat-icon">&#x2726;</span>
          <div><div class="stat-num" style="font-size:20px">${p.features.length}</div><div class="mono-eyebrow" style="font-size:10px">Key Features</div></div>
        </div>
      </div>
      <div class="detail-actions">
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-light">&#x2197; Live Demo</a>` : '<span class="btn-dark" style="opacity:0.55;cursor:default">Internal / Repo Only</span>'}
        ${p.repoUrl ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-dark">&lt;/&gt; Source Code</a>` : ''}
      </div>
      <div class="mono-eyebrow">&lt;/&gt; Technologies Used</div>
      <div class="detail-pills">${p.tech.map((t) => `<span>${t}</span>`).join('')}</div>
    </div>
    <div>
      <div class="detail-preview-box">
        <div class="proj-thumb" style="height:210px">
          <div class="thumb-top">
            <span>${p.badge}</span>
            <span class="thumb-badge ${p.liveUrl ? 'live' : ''}">${p.liveUrl ? 'LIVE' : 'REPO'}</span>
          </div>
          <div>
            <div class="thumb-title" style="font-size:26px">${p.title}</div>
            <div class="thumb-sub">${p.subtitle}</div>
          </div>
        </div>
      </div>
      <div class="detail-features-box">
        <div class="mono-eyebrow" style="color:var(--text)">&#x2726; Key Features</div>
        <ul>${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      </div>
    </div>`;

  showcaseMain.hidden = true;
  detailView.hidden = false;
  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
}

projectsGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest?.('.details-btn');
  if (btn) openProjectDetail(btn.dataset.project);
});

detailBackBtn?.addEventListener('click', () => {
  if (detailView && showcaseMain) {
    detailView.hidden = true;
    showcaseMain.hidden = false;
  }
});

// ---------------------------------------------------------------------------
// 5. Modal Lightbox (Certificate Preview & CV Summary)
// ---------------------------------------------------------------------------
const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openModal(html) {
  if (!modalOverlay || !modalBody) return;
  modalBody.innerHTML = html;
  modalOverlay.hidden = false;
}

function closeModal() {
  if (modalOverlay) modalOverlay.hidden = true;
}

modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

certsGrid?.addEventListener('click', (e) => {
  const card = e.target.closest?.('.cert-card');
  if (!card) return;
  const cert = CERTIFICATES.find((c) => c.id === card.dataset.cert);
  if (!cert) return;
  openModal(`
    <div style="background:linear-gradient(145deg,#f4f4f5,#e4e4e7);color:#18181b;padding:34px;border-radius:12px;text-align:center;border:4px solid #27272a">
      <div style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.14em;color:#52525b">${cert.issuer}</div>
      <h3 id="modal-title" style="font-family:'Space Grotesk',sans-serif;font-size:26px;margin:14px 0 8px">${cert.title}</h3>
      <div style="font-family:'JetBrains Mono',monospace;font-size:13px;color:#3f3f46;margin-bottom:18px">Awarded to <strong>BUI HUU TANH (Ryan)</strong> &bull; ${cert.year}</div>
      <p style="max-width:520px;margin:0 auto;font-size:14px;color:#3f3f46">${cert.summary}</p>
    </div>`);
});

document.getElementById('open-cv-btn')?.addEventListener('click', () => {
  openModal(`
    <span class="mono-eyebrow">CURRICULUM VITAE SUMMARY</span>
    <h3 id="modal-title" style="font-family:'Space Grotesk',sans-serif;font-size:26px;margin:8px 0 6px">Bui Huu Tanh (Ryan)</h3>
    <p style="color:var(--text-muted);margin:0 0 18px;font-size:14px">IT Helpdesk &amp; Application Support Specialist &bull; Can Tho, Viet Nam &bull; huutanhbui0709@gmail.com</p>
    <div style="display:flex;flex-direction:column;gap:14px;font-size:13.5px;color:var(--text-muted)">
      <div style="padding:14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border)">
        <strong style="color:var(--text)">IT Helpdesk &mdash; 5S Enterprise Software Solutions (03/2025 &ndash; Present)</strong>
        <ul style="margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:5px">
          <li>OTRS full ticket lifecycle maintaining &gt;95% SLA across 3,000&ndash;10,000+ users on DMS, WMS &amp; TMS.</li>
          <li>SAP incident coordination, direct English vendor communication, remote support via AnyDesk / TeamViewer / UltraViewer.</li>
          <li>Coached 4&ndash;5 support team members and built custom automation tools saving up to 90% manual effort.</li>
        </ul>
      </div>
      <div style="padding:14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border)">
        <strong style="color:var(--text)">Education &amp; Certifications</strong>
        <ul style="margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:5px">
          <li>B.E. Computer Networks &amp; Data Communications &mdash; Can Tho University (2020&ndash;2024)</li>
          <li>Back-End Programming (CUSC 2024) &bull; Intro to Cybersecurity (Cisco 2023) &bull; English B1 (CTU 2023)</li>
        </ul>
      </div>
    </div>`);
});

// ---------------------------------------------------------------------------
// 6. Scroll Reveal, Active Navbar Highlight, Contact Form & Comments
// ---------------------------------------------------------------------------
const revealEls = document.querySelectorAll('.reveal');
if (reducedMotion) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const rio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          rio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  revealEls.forEach((el) => rio.observe(el));
}

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    });
  },
  { rootMargin: '-40% 0px -50% 0px' },
);
document.querySelectorAll('section[id]').forEach((sec) => navObserver.observe(sec));

const toast = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

document.getElementById('copy-email-btn')?.addEventListener('click', async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email}`);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const name = fd.get('name');
  const email = fd.get('email');
  const message = fd.get('message');
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  window.location.href = `mailto:huutanhbui0709@gmail.com?subject=${subject}&body=${body}`;
  showToast('Opening mail client...');
});

// Comments Guestbook
const commentsList = document.getElementById('comments-list');
const STORAGE_KEY = 'tanh-portfolio-comments-v1';
const defaultComments = [
  {
    id: 'pinned-ryan',
    author: 'Bui Huu Tanh (Ryan)',
    text: 'Thanks for visiting! Feel free to check out my DMS tools, AI automation repos, or drop a message.',
    pinned: true,
    likes: 3,
    liked: false,
  },
];

function loadComments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : defaultComments;
  } catch {
    return defaultComments;
  }
}

function saveComments(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderComments() {
  if (!commentsList) return;
  const items = loadComments();
  commentsList.innerHTML = items
    .map(
      (c) => `
    <div class="comment-item ${c.pinned ? 'pinned' : ''}">
      <div class="comment-left">
        <div class="comment-avatar">${escHtml(c.author.trim()[0] || 'R').toUpperCase()}</div>
        <div>
          <div class="comment-author">
            <span>${escHtml(c.author)}</span>
            ${c.pinned ? '<span class="pin-badge">PINNED</span>' : ''}
          </div>
          <p class="comment-body">${escHtml(c.text)}</p>
        </div>
      </div>
      <button type="button" class="like-btn ${c.liked ? 'liked' : ''}" data-like-id="${c.id}">&hearts; ${c.likes}</button>
    </div>`,
    )
    .join('');
}

renderComments();

document.getElementById('comment-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nameInput = document.getElementById('comment-name');
  const textInput = document.getElementById('comment-text');
  const author = nameInput.value.trim();
  const text = textInput.value.trim();
  if (!author || !text) return;

  const items = loadComments();
  items.push({ id: `c-${Date.now()}`, author, text, pinned: false, likes: 0, liked: false });
  saveComments(items);
  renderComments();
  nameInput.value = '';
  textInput.value = '';
  showToast('Comment posted!');
});

commentsList?.addEventListener('click', (e) => {
  const btn = e.target.closest?.('.like-btn');
  if (!btn) return;
  const items = loadComments();
  const item = items.find((c) => c.id === btn.dataset.likeId);
  if (!item) return;
  item.liked = !item.liked;
  item.likes += item.liked ? 1 : -1;
  saveComments(items);
  renderComments();
});
