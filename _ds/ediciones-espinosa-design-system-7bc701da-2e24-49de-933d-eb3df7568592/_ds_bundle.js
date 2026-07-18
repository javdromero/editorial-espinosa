/* @ds-bundle: {"format":4,"namespace":"EdicionesEspinosaDesignSystem_7bc701","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Chip","sourcePath":"components/core/Chip.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"LevelBadge","sourcePath":"components/core/LevelBadge.jsx"},{"name":"ProductCard","sourcePath":"components/core/ProductCard.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"7684ebffcf52","components/core/Button.jsx":"efa7ef61a424","components/core/Chip.jsx":"7cda8d1c2268","components/core/Icon.jsx":"049d3fe8183f","components/core/IconButton.jsx":"a92b4268b664","components/core/Input.jsx":"469cb8248d28","components/core/LevelBadge.jsx":"bd314ee162d2","components/core/ProductCard.jsx":"e37ef86f706a","components/core/SectionHeading.jsx":"ccadb67ce285","ui_kits/website/App.jsx":"5c6eaab29af6","ui_kits/website/BookDetailScreen.jsx":"09eb119e8b8d","ui_kits/website/CatalogScreen.jsx":"43856caf0fe4","ui_kits/website/Footer.jsx":"c317f408d8b4","ui_kits/website/Header.jsx":"edb04df56add","ui_kits/website/HomeScreen.jsx":"dad13065f70e","ui_kits/website/data.js":"fa65051661f6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.EdicionesEspinosaDesignSystem_7bc701 = window.EdicionesEspinosaDesignSystem_7bc701 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small status / meta label. Tones: neutral | orange | blue | purple |
 * new (the "Nueva Edición" ribbon tone). Set solid for a filled fill.
 */
function Badge({
  children,
  tone = "neutral",
  solid = false,
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      soft: ["var(--gray-100)", "var(--gray-700)"],
      solid: ["var(--gray-700)", "#fff"]
    },
    orange: {
      soft: ["var(--brand-orange-100)", "var(--brand-orange-700)"],
      solid: ["var(--brand-orange)", "#fff"]
    },
    blue: {
      soft: ["var(--brand-blue-100)", "var(--brand-blue-700)"],
      solid: ["var(--brand-blue)", "#fff"]
    },
    purple: {
      soft: ["var(--brand-purple-100)", "var(--brand-purple)"],
      solid: ["var(--brand-purple)", "#fff"]
    },
    new: {
      soft: ["var(--brand-orange-100)", "var(--brand-orange-700)"],
      solid: ["var(--brand-orange)", "#fff"]
    }
  };
  const [bg, fg] = (tones[tone] || tones.neutral)[solid ? "solid" : "soft"];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "5px",
      padding: "4px 10px",
      background: bg,
      color: fg,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-xs)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      borderRadius: "var(--radius-pill)",
      lineHeight: 1.4,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — thin wrapper over the Lucide line-icon set (substitution for the
 * removed flaticon PNGs; see readme ICONOGRAPHY). Requires the Lucide UMD
 * script to be present on the page (loaded via CDN in cards / UI kits):
 *   <script src="https://unpkg.com/lucide@latest"></script>
 */
function Icon({
  name = "circle",
  size = 24,
  strokeWidth = 2,
  color = "currentColor",
  style,
  className,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && typeof window !== "undefined" && window.lucide?.createIcons) {
      window.lucide.createIcons({
        nameAttr: "data-lucide",
        root: ref.current
      });
    }
  }, [name, size, strokeWidth]);
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    className: className,
    style: {
      display: "inline-flex",
      lineHeight: 0,
      color,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    width: size,
    height: size,
    "stroke-width": strokeWidth
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — primary action element. Orange filled by default (brand signature).
 * Variants: primary | secondary | outline | ghost. Sizes: sm | md | lg.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  fullWidth = false,
  disabled = false,
  as = "button",
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 14px",
      fontSize: "0.8125rem",
      gap: "6px",
      icon: 16
    },
    md: {
      padding: "12px 22px",
      fontSize: "0.9375rem",
      gap: "8px",
      icon: 18
    },
    lg: {
      padding: "16px 30px",
      fontSize: "1.0625rem",
      gap: "10px",
      icon: 20
    }
  };
  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--text-on-primary)",
      border: "1px solid transparent",
      boxShadow: "var(--shadow-primary)"
    },
    secondary: {
      background: "var(--color-secondary)",
      color: "#fff",
      border: "1px solid transparent",
      boxShadow: "var(--shadow-sm)"
    },
    outline: {
      background: "transparent",
      color: "var(--color-secondary)",
      border: "1.5px solid var(--color-secondary)",
      boxShadow: "none"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-link)",
      border: "1px solid transparent",
      boxShadow: "none"
    }
  };
  const s = sizes[size] || sizes.md;
  const Comp = as;
  return /*#__PURE__*/React.createElement(Comp, _extends({
    disabled: as === "button" ? disabled : undefined,
    className: "ee-btn",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: s.gap,
      width: fullWidth ? "100%" : "auto",
      padding: s.padding,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: s.fontSize,
      lineHeight: 1,
      letterSpacing: "0.005em",
      borderRadius: "var(--radius-md)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      textDecoration: "none",
      whiteSpace: "nowrap",
      transition: "background var(--dur-fast) var(--ease-standard), box-shadow var(--dur-med) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
      ...variants[variant],
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.icon
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.icon
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Chip — filter / category pill (catalog filters by nivel & materia).
 * Toggleable: pass selected + onClick.
 */
function Chip({
  children,
  selected = false,
  icon,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    onClick: onClick,
    "aria-pressed": selected,
    className: "ee-chip",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "7px",
      padding: "8px 16px",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--fs-sm)",
      borderRadius: "var(--radius-pill)",
      cursor: "pointer",
      transition: "all var(--dur-fast) var(--ease-standard)",
      background: selected ? "var(--color-secondary)" : "var(--surface-card)",
      color: selected ? "#fff" : "var(--text-body)",
      border: selected ? "1.5px solid var(--color-secondary)" : "1.5px solid var(--border-subtle)",
      boxShadow: selected ? "var(--shadow-sm)" : "none",
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 15
  }), children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — compact square action carrying a single Lucide glyph.
 * Variants: solid | soft | ghost. Used in headers, cards, toolbars.
 */
function IconButton({
  icon,
  variant = "soft",
  size = 40,
  label,
  style,
  ...rest
}) {
  const variants = {
    solid: {
      background: "var(--color-primary)",
      color: "#fff",
      border: "1px solid transparent",
      boxShadow: "var(--shadow-sm)"
    },
    soft: {
      background: "var(--brand-blue-100)",
      color: "var(--color-secondary-active)",
      border: "1px solid transparent",
      boxShadow: "none"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-body)",
      border: "1px solid var(--border-subtle)",
      boxShadow: "none"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    className: "ee-iconbtn",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: "var(--radius-md)",
      cursor: "pointer",
      transition: "background var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
      ...variants[variant],
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.5)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — text field with optional leading icon (catalog search, contact forms).
 */
function Input({
  icon,
  style,
  wrapperStyle,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "0 14px",
      background: "var(--surface-card)",
      border: "1.5px solid var(--border-subtle)",
      borderRadius: "var(--radius-md)",
      transition: "border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)",
      ...wrapperStyle
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    color: "var(--text-muted)"
  }), /*#__PURE__*/React.createElement("input", _extends({
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      background: "transparent",
      padding: "12px 0",
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-body)",
      color: "var(--text-strong)",
      ...style
    }
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/LevelBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LevelBadge — the signature nivel-number disc from every book cover.
 * Encodes the curriculum level (1/2/3) with its brand color mapping
 * (N1 blue, N2 orange, N3 purple). Sizes: sm | md | lg.
 */
function LevelBadge({
  level = 1,
  size = "md",
  showLabel = false,
  style,
  ...rest
}) {
  const colors = {
    1: "var(--level-1)",
    2: "var(--level-2)",
    3: "var(--level-3)"
  };
  const sizes = {
    sm: 30,
    md: 44,
    lg: 64
  };
  const d = sizes[size] || sizes.md;
  const disc = /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: d,
      height: d,
      borderRadius: "var(--radius-pill)",
      background: colors[level] || colors[1],
      color: "#fff",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-extrabold)",
      fontSize: d * 0.5,
      lineHeight: 1,
      boxShadow: "var(--shadow-sm)"
    }
  }, level);
  if (!showLabel) return React.cloneElement(disc, {
    style: {
      ...disc.props.style,
      ...style
    },
    ...rest
  });
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      ...style
    }
  }, rest), disc, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-sm)",
      textTransform: "uppercase",
      letterSpacing: "var(--ls-eyebrow)",
      color: colors[level] || colors[1]
    }
  }, "Nivel ", level));
}
Object.assign(__ds_scope, { LevelBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/LevelBadge.jsx", error: String((e && e.message) || e) }); }

// components/core/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProductCard — the catalog book card: portrait cover, level badge, subject
 * eyebrow, title, one-line blurb, and a "Ver contenido" CTA row. Replaces the
 * unstyled repeating cover blocks on the current site.
 */
function ProductCard({
  cover,
  title,
  subject,
  level = 1,
  blurb,
  isNew = false,
  cta = "Ver contenido",
  href = "#",
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: onClick,
    className: "ee-product-card",
    style: {
      display: "flex",
      flexDirection: "column",
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      boxShadow: "var(--shadow-sm)",
      textDecoration: "none",
      transition: "transform var(--dur-med) var(--ease-standard), box-shadow var(--dur-med) var(--ease-standard)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "3 / 4",
      background: "var(--gray-100)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: cover,
    alt: title,
    loading: "lazy",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "12px",
      left: "12px"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.LevelBadge, {
    level: level,
    size: "sm"
  })), isNew && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "14px",
      right: "12px"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "new",
    solid: true
  }, "Nueva Edici\xF3n"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4) var(--space-4) var(--space-5)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      flex: 1
    }
  }, subject && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-xs)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: "var(--color-secondary)"
    }
  }, subject), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-h3)",
      lineHeight: "var(--lh-snug)",
      color: "var(--text-strong)",
      margin: 0
    }
  }, title), blurb && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-sm)",
      lineHeight: "var(--lh-normal)",
      color: "var(--text-body)",
      margin: 0
    }
  }, blurb), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: "auto",
      paddingTop: "var(--space-3)",
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-sm)",
      color: "var(--color-primary)"
    }
  }, cta, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 16
  }))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionHeading — eyebrow + title + optional lead, the recurring section
 * header rhythm across the site ("APRENDE DE MANERA FÁCIL" / title / copy).
 */
function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      textAlign: align,
      maxWidth: align === "center" ? "720px" : "none",
      margin: align === "center" ? "0 auto" : 0,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-xs)",
      letterSpacing: "var(--ls-eyebrow)",
      textTransform: "uppercase",
      color: "var(--color-primary)",
      marginBottom: "var(--space-3)"
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-extrabold)",
      fontSize: "var(--fs-h2)",
      lineHeight: "var(--lh-snug)",
      color: "var(--text-heading)",
      margin: 0
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-lead)",
      lineHeight: "var(--lh-normal)",
      color: "var(--text-body)",
      marginTop: "var(--space-4)",
      marginBottom: 0
    }
  }, lead));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
// App — wires the three website surfaces with simple nav state.
function App() {
  const {
    Header,
    Footer,
    HomeScreen,
    CatalogScreen,
    BookDetailScreen
  } = window.EEKit;
  const [view, setView] = React.useState("home");
  const [book, setBook] = React.useState(null);
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  const nav = v => {
    setView(v);
    window.scrollTo({
      top: 0
    });
  };
  const openBook = b => {
    setBook(b);
    setView("book");
    window.scrollTo({
      top: 0
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--surface-page)"
    }
  }, /*#__PURE__*/React.createElement(Header, {
    current: view === "book" ? "catalog" : view,
    onNav: nav
  }), view === "home" && /*#__PURE__*/React.createElement(HomeScreen, {
    onNav: nav,
    onOpenBook: openBook
  }), view === "catalog" && /*#__PURE__*/React.createElement(CatalogScreen, {
    onOpenBook: openBook
  }), view === "book" && /*#__PURE__*/React.createElement(BookDetailScreen, {
    book: book,
    onBack: () => nav("catalog")
  }), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BookDetailScreen.jsx
try { (() => {
// BookDetailScreen — cover, meta, pedagogy tabs (Divi Theme Builder template),
// and course units. Mirrors the repeating ~45 book-detail pages.
const DS_BD = window.EdicionesEspinosaDesignSystem_7bc701;
function BookDetailScreen({
  book,
  onBack
}) {
  const {
    Button,
    Badge,
    LevelBadge,
    Icon
  } = DS_BD;
  const b = book || window.EE_BOOKS[6];
  const tabs = [["Ver contenido", "book-open"], ["Aprendizaje Basado en Proyectos", "folder-kanban"], ["Aprendizaje en Contextos Reales", "globe"], ["Role Playing", "users"], ["Metodología STEAM", "flask-conical"], ["Referencias Bibliográficas", "bookmark"]];
  const [tab, setTab] = React.useState(0);
  const units = ["Unidad 1 · Introducción y conceptos fundamentales", "Unidad 2 · Herramientas y entornos de trabajo", "Unidad 3 · Aplicación práctica y proyectos", "Unidad 4 · Evaluación y metacognición"];
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "32px var(--container-pad) 0"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "var(--text-link)",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 14,
      padding: 0,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), " Volver al cat\xE1logo"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "340px 1fr",
      gap: 48,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      top: 88
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: b.cover,
    alt: b.title,
    style: {
      width: "100%",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-lg)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "log-in",
    fullWidth: true,
    as: "a",
    href: "#",
    onClick: e => e.preventDefault()
  }, "Leer en la Plataforma"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(LevelBadge, {
    level: b.level,
    showLabel: true
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "blue"
  }, b.subject), b.isNew && /*#__PURE__*/React.createElement(Badge, {
    tone: "new",
    solid: true
  }, "Nueva Edici\xF3n")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--fs-h1)",
      lineHeight: 1.1,
      color: "var(--text-heading)",
      margin: 0
    }
  }, b.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-lead)",
      lineHeight: 1.55,
      color: "var(--text-body)",
      marginTop: 16,
      maxWidth: 640
    }
  }, b.blurb, " Este libro digital combina teor\xEDa, actividades pr\xE1cticas experimentales y evaluaciones interactivas, con acompa\xF1amiento del docente. Autor: Ph.D. Jaime Espinosa."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      borderBottom: "1px solid var(--border-subtle)",
      marginTop: 32,
      paddingBottom: 0
    }
  }, tabs.map(([t, ic], i) => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setTab(i),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7,
      padding: "12px 14px",
      background: "none",
      border: "none",
      borderBottom: tab === i ? "3px solid var(--color-primary)" : "3px solid transparent",
      cursor: "pointer",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 13.5,
      color: tab === i ? "var(--color-primary)" : "var(--gray-600)",
      marginBottom: -1
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 16
  }), t))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-subtle)",
      borderRadius: "var(--radius-lg)",
      padding: 28,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 16,
      color: "var(--gray-900)",
      marginBottom: 6
    }
  }, tabs[tab][0]), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 15,
      lineHeight: 1.55,
      color: "var(--text-body)",
      margin: 0
    }
  }, "Contenido interactivo disponible en el visor del libro. Cada secci\xF3n aplica la metodolog\xEDa de aprendizaje activo de Ediciones Espinosa, con actividades y recursos descargables.")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "var(--fs-h3)",
      color: "var(--text-heading)",
      marginTop: 40,
      marginBottom: 14
    }
  }, "Unidades del libro"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, units.map((u, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      background: "#fff",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-md)",
      padding: "14px 18px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: "var(--brand-blue-100)",
      color: "var(--brand-blue-700)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 14,
      flexShrink: 0
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 15,
      color: "var(--gray-800)"
    }
  }, u), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 18,
    color: "var(--text-muted)",
    style: {
      marginLeft: "auto"
    }
  })))))));
}
window.EEKit = Object.assign(window.EEKit || {}, {
  BookDetailScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BookDetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CatalogScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// CatalogScreen — search, nivel + materia filters, responsive product grid.
const DS_CS = window.EdicionesEspinosaDesignSystem_7bc701;
function CatalogScreen({
  onOpenBook
}) {
  const {
    ProductCard,
    Chip,
    Input,
    SectionHeading,
    LevelBadge
  } = DS_CS;
  const books = window.EE_BOOKS;
  const [level, setLevel] = React.useState(0); // 0 = all
  const [subject, setSubject] = React.useState("Todos");
  const [q, setQ] = React.useState("");
  const subjects = window.EE_SUBJECTS;
  const filtered = books.filter(b => (level === 0 || b.level === level) && (subject === "Todos" || b.subject === subject) && (q === "" || (b.title + b.subject).toLowerCase().includes(q.toLowerCase())));
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "48px var(--container-pad) 0"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Biblioteca virtual",
    title: "Cat\xE1logo Ediciones Espinosa",
    lead: "Explora los libros por nivel y por materia. Cada t\xEDtulo incluye contenido interactivo y metodolog\xEDas de aprendizaje activo."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "28px 0 8px",
      maxWidth: 440
    }
  }, /*#__PURE__*/React.createElement(Input, {
    icon: "search",
    placeholder: "Busca un libro o materia\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      margin: "18px 0",
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginRight: 4
    }
  }, "Nivel"), /*#__PURE__*/React.createElement(Chip, {
    selected: level === 0,
    onClick: () => setLevel(0)
  }, "Todos"), [1, 2, 3].map(n => /*#__PURE__*/React.createElement(Chip, {
    key: n,
    selected: level === n,
    onClick: () => setLevel(n)
  }, "Nivel ", n))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginBottom: 32,
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginRight: 4
    }
  }, "Materia"), subjects.map(s => /*#__PURE__*/React.createElement(Chip, {
    key: s,
    selected: subject === s,
    onClick: () => setSubject(s)
  }, s))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--text-muted)"
    }
  }, filtered.length, " ", filtered.length === 1 ? "libro" : "libros")), filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "64px 0",
      textAlign: "center",
      color: "var(--text-muted)",
      fontFamily: "var(--font-body)"
    }
  }, "No hay libros que coincidan con tu b\xFAsqueda.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "var(--grid-gap)"
    }
  }, filtered.map(b => /*#__PURE__*/React.createElement(ProductCard, _extends({
    key: b.id
  }, b, {
    onClick: e => {
      e.preventDefault();
      onOpenBook(b);
    }
  })))));
}
window.EEKit = Object.assign(window.EEKit || {}, {
  CatalogScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CatalogScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
// Footer — contact band (email, hours, WhatsApp) + copyright, on brand purple.
const DS_F = window.EdicionesEspinosaDesignSystem_7bc701;
function Footer() {
  const {
    Icon
  } = DS_F;
  const item = (icon, label, val) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: "var(--radius-md)",
      background: "rgba(255,255,255,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 13,
      color: "#fff"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "rgba(255,255,255,0.7)"
    }
  }, val)));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--brand-purple)",
      marginTop: "var(--section-gap)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "56px var(--container-pad) 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 32,
      alignItems: "center",
      justifyContent: "space-between",
      paddingBottom: 32,
      borderBottom: "1px solid rgba(255,255,255,0.15)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo.png",
    alt: "Ediciones Espinosa",
    style: {
      height: 64,
      background: "#fff",
      borderRadius: 14,
      padding: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 28
    }
  }, item("mail", "Correo", "info@edicionesespinosa.com"), item("clock", "Horario", "Lun–Vie 09h00–17h30"), item("message-circle", "WhatsApp", "099 474 3761"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 16,
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "rgba(255,255,255,0.6)"
    }
  }, "Derechos Reservados Ediciones Espinosa 2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.85)",
      textDecoration: "none"
    }
  }, "Cat\xE1logo"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.85)",
      textDecoration: "none"
    }
  }, "Accede a la Plataforma")))));
}
window.EEKit = Object.assign(window.EEKit || {}, {
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
// Header — sticky translucent nav with logo, links, and the login CTA.
const DS_H = window.EdicionesEspinosaDesignSystem_7bc701;
function Header({
  current,
  onNav
}) {
  const {
    Button,
    IconButton
  } = DS_H;
  const links = [["home", "Inicio"], ["catalog", "Catálogo"]];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: "rgba(255,255,255,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "12px var(--container-pad)",
      display: "flex",
      alignItems: "center",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav("home");
    },
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo.png",
    alt: "Ediciones Espinosa",
    style: {
      height: 44
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 6,
      marginLeft: 12
    }
  }, links.map(([k, l]) => /*#__PURE__*/React.createElement("a", {
    key: k,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(k);
    },
    style: {
      padding: "8px 14px",
      borderRadius: "var(--radius-md)",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 15,
      textDecoration: "none",
      color: current === k ? "var(--color-primary)" : "var(--gray-700)",
      background: current === k ? "var(--brand-orange-100)" : "transparent"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "log-in",
    as: "a",
    href: "#",
    onClick: e => e.preventDefault()
  }, "Accede a la Plataforma"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "none"
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "menu",
    variant: "ghost",
    label: "Men\xFA"
  })))));
}
window.EEKit = Object.assign(window.EEKit || {}, {
  Header
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// HomeScreen — hero, featured catalog, "aprende de manera fácil", benefits.
const DS_HS = window.EdicionesEspinosaDesignSystem_7bc701;
function HomeScreen({
  onNav,
  onOpenBook
}) {
  const {
    Button,
    Badge,
    ProductCard,
    SectionHeading,
    Icon
  } = DS_HS;
  const books = window.EE_BOOKS;
  const featured = books.slice(0, 6);
  const benefits = [["mouse-pointer-click", "Intuitiva", "Fácil de usar en cualquier dispositivo"], ["monitor-play", "E-Learning", "Aprendizaje 100% en línea"], ["wifi", "Educación remota", "Mediada por tecnologías"], ["book-open-check", "Herramienta didáctica", "Facilita enseñar y aprender"]];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "56px var(--container-pad) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      background: "var(--gradient-cool)",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(circle at 85% 20%, rgba(255,94,0,0.5), transparent 45%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: 24,
      alignItems: "center",
      padding: "56px 56px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 56
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "new",
    solid: true
  }, "Edici\xF3n 2026"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--fs-display)",
      lineHeight: 1.05,
      letterSpacing: "-0.01em",
      color: "#fff",
      margin: "18px 0 0"
    }
  }, "Plataforma online para estudiantes de bachillerato"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-lead)",
      lineHeight: 1.55,
      color: "rgba(255,255,255,0.9)",
      maxWidth: 520,
      margin: "18px 0 28px"
    }
  }, "Abre las puertas al futuro de la educaci\xF3n. Accede a una educaci\xF3n de calidad sin importar tu ubicaci\xF3n ni tu ritmo."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "log-in",
    as: "a",
    href: "#",
    onClick: e => e.preventDefault()
  }, "Accede a la Plataforma"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    iconRight: "arrow-right",
    onClick: () => onNav("catalog"),
    style: {
      color: "#fff",
      borderColor: "rgba(255,255,255,0.7)"
    }
  }, "Explorar cat\xE1logo"))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: "end",
      display: "flex",
      gap: 16,
      paddingBottom: 0,
      transform: "translateY(28px)"
    }
  }, featured.slice(0, 2).map((b, i) => /*#__PURE__*/React.createElement("img", {
    key: b.id,
    src: b.cover,
    alt: b.title,
    style: {
      width: "50%",
      borderRadius: 12,
      boxShadow: "var(--shadow-lg)",
      transform: i === 0 ? "rotate(-4deg)" : "rotate(4deg) translateY(18px)"
    }
  })))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--section-gap) var(--container-pad) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginBottom: 32,
      flexWrap: "wrap",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Biblioteca virtual",
    title: "Explora nuestra Edici\xF3n 2026"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconRight: "arrow-right",
    onClick: () => onNav("catalog")
  }, "Ver todo el cat\xE1logo")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "var(--grid-gap)"
    }
  }, featured.map(b => /*#__PURE__*/React.createElement(ProductCard, _extends({
    key: b.id
  }, b, {
    onClick: e => {
      e.preventDefault();
      onOpenBook(b);
    }
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--section-gap) var(--container-pad) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 48,
      alignItems: "center",
      background: "var(--surface-subtle)",
      borderRadius: "var(--radius-xl)",
      padding: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: "Aprende de manera f\xE1cil",
    title: "Plataforma din\xE1mica e intuitiva",
    lead: "El rol del docente se transforma en gu\xEDa y acompa\xF1ante del proceso de aprendizaje, adaptando las estrategias a cada estudiante. La interacci\xF3n y el acompa\xF1amiento son los pilares del \xE9xito educativo."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 24
    }
  }, ["Contacto con el docente", "Aprendizaje autónomo", "Práctico–experimental"].map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 13,
      color: "var(--brand-purple)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check-circle-2",
    size: 16,
    color: "var(--color-primary)"
  }), t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, benefits.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      background: "#fff",
      borderRadius: "var(--radius-lg)",
      padding: 22,
      border: "1px solid var(--border-subtle)",
      boxShadow: "var(--shadow-xs)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 48,
      height: 48,
      borderRadius: "var(--radius-md)",
      background: "var(--brand-orange-100)",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-primary)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 16,
      color: "var(--gray-900)",
      marginTop: 14
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--text-body)",
      marginTop: 4,
      lineHeight: 1.45
    }
  }, d)))))));
}
window.EEKit = Object.assign(window.EEKit || {}, {
  HomeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
// Catalog sample — real Ediciones Espinosa titles + covers copied into /assets/covers.
window.EE_BOOKS = [{
  id: "tic-1",
  title: "Fundamentos de las TIC 1",
  subject: "TIC",
  level: 1,
  cover: "../../assets/covers/tic-1.jpeg",
  blurb: "Fundamentos de las tecnologías de la información y la comunicación.",
  isNew: false
}, {
  id: "pen-1",
  title: "Pensamiento Computacional 1",
  subject: "Pensamiento Computacional",
  level: 1,
  cover: "../../assets/covers/pensamiento-1.jpeg",
  blurb: "Resolución de problemas con lógica y algoritmos.",
  isNew: false
}, {
  id: "eti-1",
  title: "Ética y Ciudadanía Digital 1",
  subject: "Ética",
  level: 1,
  cover: "../../assets/covers/etica-1.jpeg",
  blurb: "Legislación y ciudadanía digital responsable.",
  isNew: false
}, {
  id: "ele-1",
  title: "Electricidad y Electrónica 1",
  subject: "Electrónica",
  level: 1,
  cover: "../../assets/covers/electricidad-1.jpeg",
  blurb: "Fundamentos básicos de electricidad y electrónica.",
  isNew: false
}, {
  id: "sis-1",
  title: "Sistemas Operativos y Aplicaciones 1",
  subject: "Sistemas Operativos",
  level: 1,
  cover: "../../assets/covers/sistemas-1.jpeg",
  blurb: "Manejo de sistemas operativos y aplicaciones.",
  isNew: false
}, {
  id: "sop-1",
  title: "Soporte Técnico Informático 1",
  subject: "Soporte Técnico",
  level: 1,
  cover: "../../assets/covers/soporte-1.jpeg",
  blurb: "Diagnóstico y soporte de equipos informáticos.",
  isNew: false
}, {
  id: "rob-1",
  title: "Robótica 1",
  subject: "Robótica",
  level: 1,
  cover: "../../assets/covers/robotica-1.jpg",
  blurb: "Aprende haciendo con proyectos y ferias de robótica.",
  isNew: true
}, {
  id: "her-1",
  title: "Herramientas Digitales 1",
  subject: "Herramientas Digitales",
  level: 1,
  cover: "../../assets/covers/herramientas-1.jpg",
  blurb: "Productividad y colaboración con herramientas en línea.",
  isNew: true
}, {
  id: "com-1",
  title: "Computación Elemental 1",
  subject: "Computación Elemental",
  level: 1,
  cover: "../../assets/covers/computacion-1.png",
  blurb: "Primeros pasos en el mundo de la computación.",
  isNew: true
}, {
  id: "emp-1",
  title: "Emprendimiento y Gestión 1",
  subject: "Emprendimiento",
  level: 1,
  cover: "../../assets/covers/emprendimiento-1.png",
  blurb: "Ideas, proyectos y gestión para emprender.",
  isNew: true
}, {
  id: "ciu-1",
  title: "Educación para la Ciudadanía 1",
  subject: "Ciudadanía",
  level: 1,
  cover: "../../assets/covers/ciudadania-1.png",
  blurb: "Convivencia, derechos y participación.",
  isNew: true
}, {
  id: "red-2",
  title: "Redes y Conectividad 2",
  subject: "Redes",
  level: 2,
  cover: "../../assets/covers/redes-2.jpg",
  blurb: "Diseño y administración de redes de datos.",
  isNew: false
}, {
  id: "des-2",
  title: "Diseño y Desarrollo Web 2",
  subject: "Desarrollo Web",
  level: 2,
  cover: "../../assets/covers/desarrollo-2.jpeg",
  blurb: "Construye sitios y aplicaciones web modernas.",
  isNew: true
}, {
  id: "bdd-2",
  title: "Programación y Base de Datos 2",
  subject: "Programación",
  level: 2,
  cover: "../../assets/covers/basededatos-2.jpeg",
  blurb: "Programación estructurada y bases de datos.",
  isNew: true
}, {
  id: "man-3",
  title: "Mantenimiento Preventivo 3",
  subject: "Mantenimiento",
  level: 3,
  cover: "../../assets/covers/mantenimiento-3.jpg",
  blurb: "Mantenimiento preventivo y correctivo de equipos.",
  isNew: false
}, {
  id: "ofi-3",
  title: "Aplicaciones Ofimáticas 3",
  subject: "Ofimática",
  level: 3,
  cover: "../../assets/covers/ofimatica-3.jpeg",
  blurb: "Ofimática local y en línea a nivel avanzado.",
  isNew: true
}];
window.EE_SUBJECTS = ["Todos", "TIC", "Robótica", "Electrónica", "Redes", "Programación", "Sistemas Operativos", "Soporte Técnico"];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.LevelBadge = __ds_scope.LevelBadge;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

})();
