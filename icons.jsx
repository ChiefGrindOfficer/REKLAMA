// icons.jsx — minimal industrial line icons for services

const Icon = ({ d, stroke = "currentColor", size = 28, strokeWidth = 1.6, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="square" strokeLinejoin="miter">
    {typeof d === 'string' ? <path d={d} /> : d}
  </svg>
);

// Лайтбокс / вывеска со светом
const IconLightbox = () => (
  <Icon d={<>
    <rect x="3" y="6" width="22" height="13" />
    <line x1="3" y1="11" x2="25" y2="11" />
    <line x1="9" y1="22" x2="9" y2="19" />
    <line x1="19" y1="22" x2="19" y2="19" />
    <line x1="14" y1="2" x2="14" y2="5" />
    <line x1="7" y1="3" x2="9" y2="5" />
    <line x1="21" y1="3" x2="19" y2="5" />
  </>} />
);

// Объёмные буквы — letter A with depth
const IconLetters = () => (
  <Icon d={<>
    <path d="M5 22 L11 6 L17 22" />
    <path d="M8 16 L14 16" />
    <path d="M17 22 L20 19 L14 3 L11 6" />
    <path d="M14 3 L17 6" />
  </>} />
);

// Неон — squiggly tube
const IconNeon = () => (
  <Icon d={<>
    <path d="M4 9 C 4 6, 8 6, 8 9 L 8 19 C 8 22, 12 22, 12 19 L 12 9 C 12 6, 16 6, 16 9 L 16 19 C 16 22, 20 22, 20 19 L 20 9" />
    <circle cx="20" cy="9" r="1.5" fill="currentColor" />
    <circle cx="4" cy="9" r="1.5" fill="currentColor" />
  </>} strokeWidth={1.8} />
);

// Баннер / широкоформат
const IconBanner = () => (
  <Icon d={<>
    <rect x="3" y="6" width="22" height="14" />
    <line x1="3" y1="6" x2="3" y2="24" />
    <line x1="25" y1="6" x2="25" y2="24" />
    <line x1="7" y1="11" x2="21" y2="11" />
    <line x1="7" y1="15" x2="17" y2="15" />
  </>} />
);

// Плёнка — roll
const IconFilm = () => (
  <Icon d={<>
    <ellipse cx="6" cy="14" rx="3" ry="9" />
    <path d="M6 5 L22 5 L22 23 L6 23" />
    <line x1="6" y1="23" x2="6" y2="5" />
    <line x1="11" y1="9" x2="20" y2="9" />
    <line x1="11" y1="14" x2="20" y2="14" />
    <line x1="11" y1="19" x2="20" y2="19" />
  </>} />
);

// Композитные панели — фасад
const IconFacade = () => (
  <Icon d={<>
    <rect x="3" y="3" width="22" height="22" />
    <line x1="3" y1="9" x2="25" y2="9" />
    <line x1="3" y1="15" x2="25" y2="15" />
    <line x1="3" y1="21" x2="25" y2="21" />
    <line x1="10" y1="3" x2="10" y2="25" />
    <line x1="18" y1="3" x2="18" y2="25" />
  </>} strokeWidth={1.4} />
);

// Интерьер магазина
const IconInterior = () => (
  <Icon d={<>
    <path d="M3 11 L14 4 L25 11" />
    <path d="M5 11 L5 24 L23 24 L23 11" />
    <rect x="9" y="14" width="10" height="6" />
    <line x1="14" y1="14" x2="14" y2="20" />
  </>} />
);

// Монтаж — кран
const IconMount = () => (
  <Icon d={<>
    <line x1="6" y1="3" x2="6" y2="24" />
    <line x1="6" y1="6" x2="22" y2="6" />
    <line x1="22" y1="6" x2="22" y2="11" />
    <line x1="6" y1="10" x2="14" y2="6" />
    <rect x="20" y="11" width="4" height="4" />
    <line x1="3" y1="24" x2="10" y2="24" />
  </>} />
);

const ArrowRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
    <line x1="2" y1="7" x2="12" y2="7" />
    <polyline points="8,3 12,7 8,11" />
  </svg>
);

const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
    <line x1="3" y1="11" x2="11" y2="3" />
    <polyline points="5,3 11,3 11,9" />
  </svg>
);

const WhatsAppIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.3 0 1.3.9 2.6 1.1 2.8.1.2 1.9 3 4.7 4.1 1.4.5 2 .6 2.7.5.4-.1 1.3-.6 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.5-.3zM12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.3 1.3 4.8L2 22l5.4-1.4c1.4.8 3 1.2 4.6 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.8.9-3.1-.2-.3C4 14.8 3.6 13.4 3.6 12c0-4.6 3.8-8.4 8.4-8.4s8.4 3.8 8.4 8.4-3.8 8-8.4 8z"/>
  </svg>
);

const TgIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.5 3.5L2.6 10.8c-1 .4-.9 1.6.2 1.8l4.7 1.1 1.8 5.8c.2.7 1 .9 1.5.4l2.7-2.7 5 3.7c.7.5 1.7.1 1.9-.7l3.2-15.4c.2-1.1-.9-2-2.1-1.3zM9.3 14.6l-1 4.1L7.5 14l10.9-9-9.1 9.6z"/>
  </svg>
);

Object.assign(window, {
  Icon, IconLightbox, IconLetters, IconNeon, IconBanner, IconFilm, IconFacade, IconInterior, IconMount,
  ArrowRight, ArrowUpRight, WhatsAppIcon, TgIcon,
});
