/* @ds-bundle: {"format":4,"namespace":"PixelmWeDesignSystem_3213c3","components":[{"name":"Badge","sourcePath":"components/badges/Badge.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"TextLink","sourcePath":"components/buttons/TextLink.jsx"},{"name":"Card","sourcePath":"components/cards/Card.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"Avatar","sourcePath":"components/media/Avatar.jsx"},{"name":"IconCircle","sourcePath":"components/media/IconCircle.jsx"}],"sourceHashes":{"components/badges/Badge.jsx":"a13fe1155f90","components/buttons/Button.jsx":"129e96fc42d4","components/buttons/IconButton.jsx":"e52fe98ea2aa","components/buttons/TextLink.jsx":"a82f78732a60","components/cards/Card.jsx":"cb4aea365816","components/forms/Checkbox.jsx":"e2942a8c1374","components/forms/Input.jsx":"3ae3ce22d942","components/forms/Radio.jsx":"da888c4d4168","components/forms/Textarea.jsx":"35a2b25864bd","components/media/Avatar.jsx":"2ea67a79c3d0","components/media/IconCircle.jsx":"98d1735bf861","ui_kits/website/Chrome.jsx":"25528bf01a08","ui_kits/website/ContactPage.jsx":"5c81686b9109","ui_kits/website/HomeBottom.jsx":"44416f5d63d5","ui_kits/website/HomeTop.jsx":"816234b43483"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PixelmWeDesignSystem_3213c3 = window.PixelmWeDesignSystem_3213c3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/badges/Badge.jsx
try { (() => {
const SIZES = {
  small: {
    padding: '6px 12px',
    fontSize: 14,
    lineHeight: '1.143em'
  },
  default: {
    padding: '10px 16px',
    fontSize: 16,
    lineHeight: '1.125em'
  },
  large: {
    padding: '14px 22px',
    fontSize: 18,
    lineHeight: '1.111em'
  }
};
const TONES = {
  primary: ['var(--primary-1)', 'var(--neutral-100)', 'var(--secondary-1)', 'var(--primary-1)'],
  neutral: ['var(--neutral-700)', 'var(--neutral-100)', 'var(--neutral-200)', 'var(--neutral-700)'],
  orange: ['var(--moewe-orange)', 'var(--primary-1)', 'var(--secondary-3)', 'var(--moewe-brick)'],
  blue: ['var(--blue-400)', 'var(--neutral-100)', 'var(--blue-100)', 'var(--blue-400)'],
  green: ['var(--green-400)', 'var(--neutral-100)', 'var(--green-100)', 'var(--green-400)'],
  red: ['var(--red-400)', 'var(--neutral-100)', 'var(--red-100)', 'var(--red-400)']
};
function Badge({
  kind = 'primary',
  tone = 'primary',
  size = 'default',
  children,
  style
}) {
  const t = TONES[tone] || TONES.primary,
    s = SIZES[size] || SIZES.default,
    solid = kind === 'primary';
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      boxSizing: 'border-box',
      padding: s.padding,
      fontFamily: 'var(--font-sans)',
      fontSize: s.fontSize,
      lineHeight: s.lineHeight,
      fontWeight: 500,
      whiteSpace: 'nowrap',
      borderRadius: 'var(--radius-pill)',
      background: solid ? t[0] : t[2],
      color: solid ? t[1] : t[3],
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Badge.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
const SIZES = {
  small: {
    padding: '16px 24px',
    fontSize: 16,
    lineHeight: '1.125em'
  },
  default: {
    padding: '20px 32px',
    fontSize: 18,
    lineHeight: '1.111em'
  },
  large: {
    padding: '24px 40px',
    fontSize: 20,
    lineHeight: '1.1em'
  }
};
const VARIANTS = {
  primary: {
    bg: 'var(--primary-1)',
    bgH: 'var(--primary-1-hover)',
    fg: 'var(--neutral-100)',
    border: 'var(--primary-1)',
    sh: 'var(--shadow-btn-color-01)',
    shH: 'var(--shadow-btn-color-02)'
  },
  secondary: {
    bg: 'var(--neutral-100)',
    bgH: 'var(--neutral-100)',
    fg: 'var(--primary-1)',
    border: 'var(--neutral-300)',
    borderH: 'var(--primary-1)',
    sh: 'var(--shadow-btn-white-01)',
    shH: 'var(--shadow-btn-white-02)'
  },
  white: {
    bg: 'var(--neutral-100)',
    bgH: 'var(--neutral-200)',
    fg: 'var(--primary-1)',
    border: 'var(--neutral-100)',
    sh: 'var(--shadow-btn-white-01)',
    shH: 'var(--shadow-btn-white-03)'
  },
  'secondary-white': {
    bg: 'transparent',
    bgH: 'rgba(255,255,255,.08)',
    fg: 'var(--neutral-100)',
    border: 'rgba(255,255,255,.35)',
    borderH: 'var(--neutral-100)',
    sh: 'none',
    shH: 'none'
  },
  accent: {
    bg: 'var(--moewe-orange)',
    bgH: 'var(--orange-300)',
    fg: 'var(--primary-1)',
    border: 'var(--moewe-orange)',
    sh: 'var(--shadow-btn-color-01)',
    shH: 'var(--shadow-btn-color-02)'
  }
};
function Button({
  variant = 'primary',
  size = 'default',
  href,
  iconLeft,
  iconRight,
  disabled = false,
  fullWidth = false,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary,
    s = SIZES[size] || SIZES.default;
  const hov = h && !disabled;
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, {
    href,
    onClick: disabled ? undefined : onClick,
    disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      boxSizing: 'border-box',
      padding: s.padding,
      fontFamily: 'var(--font-sans)',
      fontSize: s.fontSize,
      lineHeight: s.lineHeight,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      textDecoration: 'none',
      color: v.fg,
      background: hov ? v.bgH : v.bg,
      border: '1px solid ' + (hov && v.borderH ? v.borderH : v.border),
      borderRadius: 'var(--radius-pill)',
      boxShadow: hov ? v.shH : v.sh,
      transform: hov ? 'translate3d(0,-2px,0)' : 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background-color var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
      ...style
    }
  }, iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function IconButton({
  variant = 'primary',
  size = 48,
  href,
  label,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const dark = variant === 'primary';
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, {
    href,
    onClick,
    'aria-label': label,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      boxSizing: 'border-box',
      padding: 0,
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + (dark ? 'var(--primary-1)' : h ? 'var(--primary-1)' : 'var(--neutral-300)'),
      background: dark ? h ? 'var(--primary-1-hover)' : 'var(--primary-1)' : 'var(--neutral-100)',
      color: dark ? 'var(--neutral-100)' : 'var(--primary-1)',
      boxShadow: h ? dark ? 'var(--shadow-btn-color-02)' : 'var(--shadow-btn-white-02)' : 'none',
      transform: h ? 'translate3d(0,-2px,0)' : 'none',
      cursor: 'pointer',
      transition: 'all var(--dur-base) var(--ease-out)',
      textDecoration: 'none',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/TextLink.jsx
try { (() => {
function TextLink({
  href = '#',
  arrow = true,
  tone = 'dark',
  children,
  onClick,
  style
}) {
  const [h, setH] = React.useState(false);
  const fg = tone === 'light' ? 'var(--neutral-100)' : 'var(--primary-1)';
  return React.createElement('a', {
    href,
    onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 18,
      lineHeight: '1.111em',
      fontWeight: 600,
      color: h ? 'var(--moewe-ember)' : fg,
      textDecoration: 'none',
      transition: 'color var(--dur-base) var(--ease-out)',
      ...style
    }
  }, children, arrow ? React.createElement('span', {
    'aria-hidden': true,
    style: {
      display: 'inline-block',
      transform: h ? 'translateX(4px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }, '→') : null);
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/cards/Card.jsx
try { (() => {
const PAD = {
  none: 0,
  sm: 24,
  md: 40,
  lg: 56
};
function Card({
  tone = 'white',
  padding = 'md',
  hover = false,
  href,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const dark = tone === 'dark';
  const bg = {
    white: 'var(--surface-card)',
    subtle: 'var(--surface-subtle)',
    warm: 'var(--surface-warm)',
    peach: 'var(--surface-peach)',
    dark: 'var(--surface-dark)'
  }[tone] || 'var(--surface-card)';
  const lift = hover && h;
  const Tag = href ? 'a' : 'div';
  return React.createElement(Tag, {
    href,
    onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      padding: PAD[padding] ?? 40,
      background: bg,
      color: dark ? 'var(--text-on-dark-muted)' : 'var(--text-body)',
      border: tone === 'white' ? '1px solid var(--neutral-300)' : '1px solid transparent',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      textDecoration: 'none',
      boxShadow: tone === 'white' ? lift ? 'var(--shadow-04)' : 'var(--shadow-02)' : 'none',
      transform: lift ? 'translate3d(0,-6px,0)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
      cursor: hover ? 'pointer' : undefined,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Card.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  name,
  value,
  disabled = false,
  style
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    const n = !on;
    if (checked === undefined) setInner(n);
    onChange && onChange(n, value);
  };
  return React.createElement('label', {
    onClick: toggle,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      lineHeight: '1.125em',
      color: 'var(--neutral-700)',
      ...style
    }
  }, React.createElement('span', {
    role: 'checkbox',
    'aria-checked': on,
    style: {
      width: 24,
      height: 24,
      flexShrink: 0,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-xs)',
      border: '1px solid ' + (on ? 'var(--primary-1)' : 'var(--neutral-300)'),
      background: on ? 'var(--primary-1)' : 'var(--neutral-100)',
      boxShadow: 'var(--shadow-01)',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, on ? React.createElement('svg', {
    width: 12,
    height: 10,
    viewBox: '0 0 12 10',
    fill: 'none'
  }, React.createElement('path', {
    d: 'M1 5l3.5 3.5L11 1.5',
    stroke: '#fff',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  })) : null), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const FIELD = {
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'var(--font-sans)',
  fontSize: 18,
  lineHeight: '1.111em',
  color: 'var(--primary-1)',
  background: 'var(--neutral-100)',
  border: '1px solid var(--neutral-300)',
  borderRadius: 'var(--radius-sm)',
  outline: 'none',
  boxShadow: 'var(--shadow-01)',
  transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)'
};
const LABEL = {
  display: 'block',
  marginBottom: 12,
  fontFamily: 'var(--font-sans)',
  fontSize: 16,
  lineHeight: '1.125em',
  fontWeight: 600,
  color: 'var(--primary-1)'
};
function Input({
  label,
  placeholder,
  type = 'text',
  value,
  defaultValue,
  onChange,
  error,
  icon,
  button,
  id,
  style
}) {
  const [f, setF] = React.useState(false);
  const bc = error ? 'var(--red-400)' : f ? 'var(--primary-1)' : 'var(--neutral-300)';
  return React.createElement('div', {
    style
  }, label ? React.createElement('label', {
    htmlFor: id,
    style: LABEL
  }, label) : null, React.createElement('div', {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, icon ? React.createElement('span', {
    style: {
      position: 'absolute',
      left: 20,
      display: 'flex',
      color: 'var(--neutral-500)'
    }
  }, icon) : null, React.createElement('input', {
    id,
    type,
    placeholder,
    value,
    defaultValue,
    onChange,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      ...FIELD,
      minHeight: 64,
      padding: button ? '16px 170px 16px ' + (icon ? '52px' : '24px') : '16px 24px 16px ' + (icon ? '52px' : '24px'),
      borderColor: bc,
      boxShadow: f ? '0 0 0 3px rgba(255,138,31,.22)' : FIELD.boxShadow
    }
  }), button ? React.createElement('div', {
    style: {
      position: 'absolute',
      right: 6
    }
  }, button) : null), error ? React.createElement('div', {
    style: {
      marginTop: 8,
      fontSize: 14,
      lineHeight: '1.4',
      color: 'var(--red-400)'
    }
  }, error) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  defaultChecked = false,
  onChange,
  name,
  value,
  disabled = false,
  style
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    const n = true;
    if (checked === undefined) setInner(n);
    onChange && onChange(n, value);
  };
  return React.createElement('label', {
    onClick: toggle,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      lineHeight: '1.125em',
      color: 'var(--neutral-700)',
      ...style
    }
  }, React.createElement('span', {
    role: 'radio',
    'aria-checked': on,
    style: {
      width: 24,
      height: 24,
      flexShrink: 0,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '50%',
      border: '1px solid ' + (on ? 'var(--primary-1)' : 'var(--neutral-300)'),
      background: 'var(--neutral-100)',
      boxShadow: 'var(--shadow-01)',
      transition: 'all var(--dur-fast) var(--ease-out)'
    }
  }, on ? React.createElement('span', {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--primary-1)'
    }
  }) : null), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
const FIELD = {
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'var(--font-sans)',
  fontSize: 18,
  lineHeight: '1.111em',
  color: 'var(--primary-1)',
  background: 'var(--neutral-100)',
  border: '1px solid var(--neutral-300)',
  borderRadius: 'var(--radius-sm)',
  outline: 'none',
  boxShadow: 'var(--shadow-01)',
  transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)'
};
const LABEL = {
  display: 'block',
  marginBottom: 12,
  fontFamily: 'var(--font-sans)',
  fontSize: 16,
  lineHeight: '1.125em',
  fontWeight: 600,
  color: 'var(--primary-1)'
};
function Textarea({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  rows = 5,
  id,
  style
}) {
  const [f, setF] = React.useState(false);
  return React.createElement('div', {
    style
  }, label ? React.createElement('label', {
    htmlFor: id,
    style: LABEL
  }, label) : null, React.createElement('textarea', {
    id,
    rows,
    placeholder,
    value,
    defaultValue,
    onChange,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      ...FIELD,
      minHeight: 164,
      padding: '20px 24px',
      resize: 'vertical',
      lineHeight: '1.667em',
      borderColor: f ? 'var(--primary-1)' : 'var(--neutral-300)',
      boxShadow: f ? '0 0 0 3px rgba(255,138,31,.22)' : FIELD.boxShadow
    }
  }));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/media/Avatar.jsx
try { (() => {
const SIZES = {
  xs: 32,
  sm: 40,
  md: 56,
  lg: 72,
  xl: 96,
  xxl: 128
};
function Avatar({
  src,
  alt = '',
  size = 'md',
  name,
  style
}) {
  const px = typeof size === 'number' ? size : SIZES[size] || 56;
  const initials = (name || alt || '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const base = {
    width: px,
    height: px,
    borderRadius: '50%',
    flexShrink: 0,
    display: 'block',
    objectFit: 'cover',
    imageRendering: 'pixelated',
    ...style
  };
  if (src) return React.createElement('img', {
    src,
    alt,
    style: base
  });
  return React.createElement('span', {
    'aria-label': alt || name,
    style: {
      ...base,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--secondary-3)',
      color: 'var(--moewe-brick)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: Math.round(px * .36)
    }
  }, initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/media/IconCircle.jsx
try { (() => {
const TONES = {
  light: ['var(--neutral-200)', 'var(--primary-1)'],
  dark: ['var(--primary-1)', 'var(--neutral-100)'],
  peach: ['var(--secondary-3)', 'var(--moewe-brick)'],
  orange: ['var(--moewe-orange)', 'var(--primary-1)'],
  white: ['var(--neutral-100)', 'var(--primary-1)']
};
function IconCircle({
  tone = 'light',
  size = 64,
  shape = 'circle',
  children,
  style
}) {
  const t = TONES[tone] || TONES.light;
  return React.createElement('span', {
    style: {
      width: size,
      height: size,
      flexShrink: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: shape === 'circle' ? '50%' : 'var(--radius-md)',
      background: t[0],
      color: t[1],
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { IconCircle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/IconCircle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Chrome.jsx
try { (() => {
const DS = window.PixelmWeDesignSystem_3213c3;
const IMG = '../../assets/images/';
function Icon({
  n,
  s = 20,
  style
}) {
  const r = React.useRef();
  React.useEffect(() => {
    r.current.innerHTML = '<i data-lucide="' + n + '" style="width:' + s + 'px;height:' + s + 'px"></i>';
    window.lucide && lucide.createIcons();
  }, [n, s]);
  return /*#__PURE__*/React.createElement("span", {
    ref: r,
    style: {
      display: 'inline-flex',
      width: s,
      height: s,
      ...style
    }
  });
}
const wrap = {
  maxWidth: 'var(--container-default)',
  margin: '0 auto',
  padding: '0 var(--container-gutter)',
  boxSizing: 'border-box'
};
function SectionHead({
  title,
  text,
  center = true,
  dark = false,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: center ? 'column' : 'row',
      alignItems: center ? 'center' : 'flex-end',
      justifyContent: 'space-between',
      gap: 24,
      textAlign: center ? 'center' : 'left',
      marginBottom: 64,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: center ? 640 : 560
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      marginBottom: text ? 16 : 0,
      color: dark ? '#fff' : undefined
    }
  }, title), text && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: dark ? 'var(--text-on-dark-muted)' : undefined
    }
  }, text)), children);
}
function Navbar({
  page,
  go
}) {
  const links = [['home', 'Start'], ['about', 'Über uns'], ['games', 'Spiele'], ['tools', 'Tools'], ['contact', 'Kontakt']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(255,255,255,.92)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--neutral-300)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: 'var(--primary-1)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'mascot.png',
    alt: "",
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      imageRendering: 'pixelated'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: '-.02em'
    }
  }, "Pixelm\xF6we")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 36
    }
  }, links.map(([k, l]) => /*#__PURE__*/React.createElement("a", {
    key: k,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(k === 'contact' ? 'contact' : 'home');
    },
    style: {
      fontSize: 18,
      lineHeight: '1.111em',
      fontWeight: 500,
      color: page === k ? 'var(--moewe-ember)' : 'var(--neutral-600)'
    }
  }, l))), /*#__PURE__*/React.createElement(DS.Button, {
    size: "small",
    onClick: () => go('contact')
  }, "Projekt anfragen")));
}
function Footer({
  go
}) {
  const cols = [['Studio', ['Start', 'Über uns', 'Logbuch', 'Kontakt']], ['Projekte', ['Spiele', 'Tools', 'Auftragsarbeiten', 'Presse']], ['Rechtliches', ['Impressum', 'Datenschutz', 'AGB']]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--primary-1)',
      color: 'var(--text-on-dark-muted)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      paddingTop: 120,
      paddingBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr)) minmax(0,1.6fr)',
      gap: 48,
      paddingBottom: 80,
      borderBottom: '1px solid var(--border-dark)'
    }
  }, cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 28
    }
  }, h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => {
      e.preventDefault();
      if (i === 'Kontakt') go('contact');
    },
    style: {
      color: 'var(--neutral-400)',
      fontSize: 16
    }
  }, i))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 12
    }
  }, "Post aus dem Hafen"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      marginBottom: 24
    }
  }, "Neue Spiele, Tools und Making-ofs. Etwa einmal im Monat, nie mehr."), /*#__PURE__*/React.createElement(DS.Input, {
    placeholder: "Deine E-Mail",
    button: /*#__PURE__*/React.createElement(DS.Button, {
      size: "small",
      variant: "white"
    }, "Abonnieren")
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 40,
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: '-.02em'
    }
  }, "Pixelm\xF6we"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14
    }
  }, "\xA9 2026 Pixelm\xF6we \xB7 Handgepixelt in Hamburg"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, ['instagram', 'youtube', 'twitch', 'github'].map(n => /*#__PURE__*/React.createElement("a", {
    key: n,
    href: "#",
    "aria-label": n,
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      border: '1px solid var(--border-dark)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    n: n,
    s: 18
  })))))));
}
Object.assign(window, {
  DS,
  IMG,
  Icon,
  wrap,
  SectionHead,
  Navbar,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactPage.jsx
try { (() => {
function ContactPage() {
  const [kind, setKind] = React.useState('spiel');
  const [sent, setSent] = React.useState(false);
  const info = [['mail', 'E-Mail', 'moin@pixelmoewe.de'], ['map-pin', 'Heimathafen', 'Hamburg'], ['clock', 'Antwortzeit', 'Meist innerhalb von zwei Werktagen']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--moewe-night)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'contact-banner.png',
    alt: "",
    style: {
      ...pix,
      position: 'absolute',
      inset: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      position: 'relative',
      minHeight: 440,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 520
    }
  }, /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "orange",
    size: "small"
  }, "Kontakt"), /*#__PURE__*/React.createElement("h1", {
    style: {
      color: '#fff',
      marginTop: 20
    }
  }, "Schick der M\xF6we eine Nachricht"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--neutral-400)',
      margin: 0
    }
  }, "Erz\xE4hl uns kurz, was du vorhast. Wir melden uns mit Fragen, einer groben Einsch\xE4tzung und einem Termin f\xFCr ein Gespr\xE4ch.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 'var(--section-py-sm)',
      paddingBottom: 'var(--section-py-sm)',
      background: 'var(--surface-warm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.6fr)',
      gap: 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, info.map(([ic, t, v]) => /*#__PURE__*/React.createElement(DS.Card, {
    key: t,
    padding: "sm",
    style: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(DS.IconCircle, {
    tone: "peach",
    size: 56
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    s: 24
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--neutral-500)'
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--primary-1)'
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      height: 260
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'mascot.png',
    style: pix,
    alt: "M\xF6we mit Pommes"
  }))), /*#__PURE__*/React.createElement(DS.Card, {
    padding: "lg"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '48px 0'
    }
  }, /*#__PURE__*/React.createElement(DS.IconCircle, {
    tone: "orange",
    size: 80
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "send",
    s: 32
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 28
    }
  }, "Nachricht ist unterwegs!"), /*#__PURE__*/React.createElement("p", null, "Danke dir. Die M\xF6we hat den Umschlag im Schnabel, wir melden uns bald."), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => setSent(false)
  }, "Noch eine Nachricht")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(DS.Input, {
    label: "Name",
    placeholder: "Jana Kr\xFCger"
  }), /*#__PURE__*/React.createElement(DS.Input, {
    label: "E-Mail",
    placeholder: "moin@beispiel.de",
    type: "email"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: 'var(--primary-1)',
      marginBottom: 16
    }
  }, "Worum geht es?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      flexWrap: 'wrap'
    }
  }, [['spiel', 'Ein Spiel'], ['tool', 'Ein Tool'], ['art', 'Pixel-Art'], ['anders', 'Etwas anderes']].map(([v, l]) => /*#__PURE__*/React.createElement(DS.Radio, {
    key: v,
    label: l,
    checked: kind === v,
    onChange: () => setKind(v)
  })))), /*#__PURE__*/React.createElement(DS.Textarea, {
    label: "Deine Idee",
    placeholder: "Erz\xE4hl uns von deinem Projekt\u2026",
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement(DS.Checkbox, {
    label: "Ich bin mit der Verarbeitung meiner Daten einverstanden.",
    style: {
      gridColumn: '1 / -1'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    type: "submit",
    onClick: () => setSent(true)
  }, "Nachricht senden")))))));
}
Object.assign(window, {
  ContactPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeBottom.jsx
try { (() => {
const STEPS = [['lightbulb', '1. Idee & Skizze', 'Wir hören zu, sortieren Wünsche und zeichnen erste Skizzen, bevor ein Pixel gesetzt wird.', 'custom-request.png'], ['gamepad-2', '2. Pixel & Code', 'Sprites, Level und Logik entstehen Stück für Stück. Du siehst jede Woche einen spielbaren Stand.', 'game-island.png'], ['rocket', '3. Release', 'Feinschliff, Test und Veröffentlichung. Danach fliegt die Möwe weiter, und wir bleiben ansprechbar.', 'harbor-banner.png']];
function Process() {
  const [i, setI] = React.useState(0);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py)',
      background: 'var(--surface-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(SectionHead, {
    dark: true,
    title: "Von der Idee zum Release",
    text: "Ein einfacher, klarer Ablauf, damit aus einer Idee ein fertiges Spiel oder Tool wird."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.5fr)',
      gap: 48,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, STEPS.map(([ic, t, d], k) => {
    const on = k === i;
    return /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => setI(k),
      style: {
        textAlign: 'left',
        cursor: 'pointer',
        display: 'flex',
        gap: 20,
        padding: 28,
        borderRadius: 'var(--radius-lg)',
        border: '1px solid ' + (on ? '#fff' : 'var(--border-dark)'),
        background: on ? '#fff' : 'transparent',
        transition: 'all var(--dur-base) var(--ease-out)',
        fontFamily: 'inherit'
      }
    }, /*#__PURE__*/React.createElement(DS.IconCircle, {
      tone: on ? 'orange' : 'white',
      size: 56,
      shape: "square"
    }, /*#__PURE__*/React.createElement(Icon, {
      n: ic,
      s: 24
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 22,
        lineHeight: '1.273em',
        marginBottom: 8,
        color: on ? 'var(--primary-1)' : '#fff'
      }
    }, t), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 16,
        lineHeight: '1.625em',
        color: on ? 'var(--neutral-600)' : 'var(--neutral-400)'
      }
    }, d)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      minHeight: 480
    }
  }, /*#__PURE__*/React.createElement("img", {
    key: i,
    src: IMG + STEPS[i][3],
    style: {
      ...pix,
      animation: 'pmFade .5s var(--ease-out)'
    },
    alt: STEPS[i][1]
  })))));
}
function CtaBand({
  go,
  compact
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: compact ? 0 : 'var(--section-py)',
      paddingBottom: 'var(--section-py-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      background: 'var(--moewe-night)',
      minHeight: 420,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'contact-banner.png',
    alt: "",
    style: {
      ...pix,
      position: 'absolute',
      inset: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginLeft: 'auto',
      maxWidth: 520,
      padding: '64px 72px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      color: '#fff'
    }
  }, "Erz\xE4hl uns von deiner Idee"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--neutral-400)',
      marginBottom: 40
    }
  }, "Ein kurzes Gespr\xE4ch ist kostenlos. Danach wei\xDFt du, was m\xF6glich ist, wie lange es dauert und was es kostet."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "white",
    onClick: () => go('contact')
  }, "Projekt anfragen"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary-white"
  }, "Unsere Spiele"))))));
}
const QUOTES = [['Platzhalter-Kundin', '@kundin', 'Platzhalter für ein echtes Zitat. Hier steht später, wie die Zusammenarbeit mit Pixelmöwe war.'], ['Platzhalter-Kunde', '@kunde', 'Platzhalter für ein echtes Zitat. Zwei bis drei Sätze, ehrlich und konkret, ohne Superlative.'], ['Platzhalter-Team', '@team', 'Platzhalter für ein echtes Zitat. Gern mit Bezug auf ein konkretes Projekt oder Spiel.']];
function Testimonials({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 'var(--section-py-sm)',
      paddingBottom: 'var(--section-py-sm)',
      background: 'var(--surface-warm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(SectionHead, {
    center: false,
    title: "Was andere \xFCber uns sagen"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    onClick: () => go('contact')
  }, "Projekt anfragen")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 28
    }
  }, QUOTES.map(([n, h, q]) => /*#__PURE__*/React.createElement(DS.Card, {
    key: n,
    padding: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    name: n,
    size: "md"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--primary-1)',
      lineHeight: 1.3
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--neutral-500)'
    }
  }, h))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, q))))));
}
const POSTS = [['game-arcade.png', 'Making-of', '12. Nov 2026', 'Wie ein Arcade-Level entsteht: vom Kritzel zum spielbaren Sprite'], ['tools-kiosk.png', 'Tools', '28. Okt 2026', 'Warum unsere Tools aussehen wie ein Hafenkiosk']];
function Articles() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(SectionHead, {
    center: false,
    title: "Aus dem Logbuch"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary"
  }, "Alle Beitr\xE4ge")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: 28
    }
  }, POSTS.map(([img, cat, date, t]) => /*#__PURE__*/React.createElement(DS.Card, {
    key: t,
    padding: "none",
    hover: true,
    href: "#"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 320
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + img,
    style: pix,
    alt: ""
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 40px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Badge, {
    kind: "secondary",
    tone: "orange",
    size: "small"
  }, cat), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--neutral-500)'
    }
  }, date)), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0
    }
  }, t)))))));
}
Object.assign(window, {
  Process,
  CtaBand,
  Testimonials,
  Articles
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeBottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeTop.jsx
try { (() => {
const pix = {
  imageRendering: 'pixelated',
  objectFit: 'cover',
  display: 'block',
  width: '100%',
  height: '100%'
};
function Hero({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 120,
      paddingBottom: 'var(--section-py-sm)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(DS.Badge, {
    kind: "secondary",
    tone: "orange"
  }, "Handgepixelt in Hamburg")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--display-1-size)',
      lineHeight: 'var(--display-1-lh)',
      maxWidth: 900,
      margin: '0 auto 24px'
    }
  }, "Kleine Spiele und Tools, Pixel f\xFCr Pixel gebaut."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 620,
      margin: '0 auto 48px'
    }
  }, "Pixelm\xF6we ist ein kleines Studio am Hafen. Wir entwickeln eigene 8-Bit-Spiele, n\xFCtzliche Werkzeuge und setzen deine Idee als Auftragsarbeit um."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    onClick: () => go('contact')
  }, "Projekt anfragen"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    href: "#services"
  }, "Was wir bauen"))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      maxWidth: 1400,
      marginTop: 80,
      display: 'grid',
      gridTemplateColumns: '1fr 1.6fr 1fr',
      gap: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 380,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'game-island.png',
    style: pix,
    alt: "Inselbau-Spiel"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 500,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      background: 'var(--moewe-night)',
      boxShadow: 'var(--shadow-05)'
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "../../assets/video/harbor-loop.mp4",
    poster: IMG + 'harbor-banner.png',
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    style: pix
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 380,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'game-arcade.png',
    style: pix,
    alt: "Arcade-Spiel"
  }))));
}
const SERVICES = [['gamepad-2', 'Spiele', 'Eigene 8-Bit-Titel mit Herz, Humor und einer Möwe, die immer irgendwo auftaucht.'], ['wrench', 'Tools', 'Kleine Werkzeuge für Planung, Listen und Alltag, im gleichen Pixel-Look.'], ['puzzle', 'Auftragsarbeiten', 'Du hast eine Idee, wir bauen das passende Stück: Mini-Game, Sprite-Set oder Web-Tool.']];
function Services({
  go
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    style: {
      paddingTop: 'var(--section-py-sm)',
      paddingBottom: 'var(--section-py)',
      background: 'var(--surface-warm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "Was die M\xF6we baut",
    text: "Drei Arten von Projekten, ein Anspruch: jeder Pixel sitzt, und alles f\xFChlt sich ein bisschen nach Hafen an."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 28
    }
  }, SERVICES.map(([ic, t, d]) => /*#__PURE__*/React.createElement(DS.Card, {
    key: t,
    hover: true,
    href: "#",
    padding: "md"
  }, /*#__PURE__*/React.createElement(DS.IconCircle, {
    tone: "dark",
    size: 72,
    shape: "square"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: ic,
    s: 30
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 32,
      marginBottom: 12
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: 24
    }
  }, d), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement(DS.TextLink, null, "Mehr erfahren"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 16,
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    onClick: () => go('contact')
  }, "Projekt anfragen"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary"
  }, "Alle Projekte"))));
}
function Story() {
  const stat = (big, small, pos) => /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      ...pos,
      background: '#fff',
      borderRadius: 'var(--radius-md)',
      padding: '24px 28px',
      boxShadow: 'var(--shadow-04)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 38,
      lineHeight: 1.2,
      fontWeight: 700,
      color: 'var(--primary-1)'
    }
  }, big), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: 'var(--neutral-600)'
    }
  }, small));
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 'var(--section-py)',
      paddingBottom: 'var(--section-py-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr',
      gap: 96,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 520,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'about-studio.png',
    style: pix,
    alt: "Die M\xF6we am Rechner"
  })), stat('Hamburg', 'Heimathafen', {
    left: -32,
    bottom: 48
  }), stat('8-Bit', 'Jeder Pixel von Hand', {
    right: -32,
    top: 48
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(DS.Badge, {
    kind: "secondary",
    tone: "neutral",
    size: "small"
  }, "\xDCber uns"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 20
    }
  }, "Die Geschichte hinter der M\xF6we"), /*#__PURE__*/React.createElement("p", null, "Angefangen hat alles mit einer M\xF6we, die Pommes klaut, und einem Abend am Hafen. Heute ist daraus ein kleines Studio geworden, das Spiele und Tools mit viel Liebe zum Detail baut."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: 40
    }
  }, "Wir arbeiten bewusst klein: wenige Projekte, daf\xFCr sorgf\xE4ltig, mit eigener Handschrift."), /*#__PURE__*/React.createElement(DS.Button, null, "Mehr \xFCber uns"))));
}
function WhyUs() {
  const points = ['Handgezeichnete Pixel statt generischer Assets', 'Klare Absprachen und feste Meilensteine', 'Spiele und Tools, die im Browser laufen'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      paddingTop: 'var(--section-py-sm)',
      paddingBottom: 'var(--section-py)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: 'grid',
      gridTemplateColumns: '1fr 1.1fr',
      gap: 96,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "Warum Pixelm\xF6we?"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: 32
    }
  }, "Wir verbinden den Charme alter 8-Bit-Spiele mit sauberer, moderner Technik. Das Ergebnis sieht nach fr\xFCher aus und funktioniert wie heute."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      marginBottom: 48
    }
  }, points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      color: 'var(--primary-1)',
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(DS.IconCircle, {
    tone: "dark",
    size: 28
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "check",
    s: 16
  })), p))), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary"
  }, "So arbeiten wir")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 520,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      background: '#fff',
      border: '1px solid var(--neutral-300)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'tools-kiosk.png',
    style: pix,
    alt: "Die M\xF6we am Kiosk"
  }))));
}
Object.assign(window, {
  pix,
  Hero,
  Services,
  Story,
  WhyUs
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeTop.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.IconCircle = __ds_scope.IconCircle;

})();
