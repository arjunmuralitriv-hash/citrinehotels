"""Generate tokens.css and tailwind-theme.css from tokens.json and check every defined colour pairing against WCAG 2.2.

Usage:  python build_tokens.py            # writes tokens.css + tailwind-theme.css, prints the contrast table
        python build_tokens.py --check    # contrast check only; exit 1 if a required pairing fails
Standard library only.
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).parent
tokens = json.loads((HERE / "tokens.json").read_text(encoding="utf-8"))
REF = re.compile(r"\{([^}]+)\}")
PREFIX = {"primitive": "", "semantic": "", "component": ""}


def leaves(node, path=()):
    for k, v in node.items():
        if k.startswith("$"):
            continue
        if isinstance(v, dict) and "$value" in v:
            yield path + (k,), v
        elif isinstance(v, dict):
            yield from leaves(v, path + (k,))


def var_name(path):
    # primitive.color.pink.500 -> --color-pink-500 ; semantic.text.primary -> --text-primary
    return "--" + "-".join(path[1:])


def lookup(dotted):
    node = tokens
    for part in dotted.split("."):
        node = node[part]
    return node["$value"]


def resolve(value):
    """Fully resolve references to a literal value (for contrast maths)."""
    while isinstance(value, str) and REF.fullmatch(value):
        value = lookup(REF.fullmatch(value).group(1))
    return value


def to_css(value):
    if isinstance(value, str):
        return REF.sub(lambda m: f"var({var_name(tuple(m.group(1).split('.')))})", value)
    if isinstance(value, list):  # DTCG cubicBezier [x1, y1, x2, y2]
        return "cubic-bezier(" + ", ".join(str(v) for v in value) + ")"
    if isinstance(value, bool):
        return "true" if value else "false"
    return str(value)


# ---- WCAG 2.2 relative luminance / contrast ----
def lum(hex_):
    h = hex_.lstrip("#")
    def ch(c):
        c = int(c, 16) / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(h[i:i + 2]) for i in (0, 2, 4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    hi, lo = sorted((lum(a), lum(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def over(fg_rgba, bg_hex):
    """Composite an rgba() string over an opaque hex colour."""
    r, g, b, a = [float(x) for x in re.findall(r"[\d.]+", fg_rgba)]
    h = bg_hex.lstrip("#")
    bg = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    return "#%02X%02X%02X" % tuple(round(c * a + bc * (1 - a)) for c, bc in zip((r, g, b), bg))


# (foreground token or hex, background token or hex, where it is used, requirement)
# requirement: "AA" = 4.5:1 text, "large" = 3:1 large text (>=24px, or >=18.66px bold), "ui" = 3:1 non-text,
# "none" = recorded on purpose to show it fails and is not allowed for that use.
S = "semantic."
P = "primitive.color."
PAIRS = [
    (S + "text.primary", S + "surface.page", "Body and heading text on white", "AA"),
    (S + "text.primary", S + "surface.subtle", "Body text on blush band or footer", "AA"),
    (S + "text.primary", S + "surface.warm", "Text on the amber-50 offers band", "AA"),
    (S + "text.secondary", S + "surface.page", "Secondary text on white", "AA"),
    (S + "text.secondary", S + "surface.subtle", "Footer text on blush", "AA"),
    (S + "text.muted", S + "surface.page", "Captions and meta on white", "AA"),
    (S + "text.muted", S + "surface.subtle", "Captions and meta on blush", "AA"),
    (S + "text.brand", S + "surface.page", "Links and eyebrows on white", "AA"),
    (S + "text.brand", S + "surface.subtle", "Links on blush", "AA"),
    (S + "text.brand", S + "surface.brand-tint", "Chip text on pink-50", "AA"),
    (S + "text.brand-hover", S + "surface.page", "Link hover", "AA"),
    (S + "action.primary-text", S + "action.primary-bg", "Primary button", "AA"),
    (S + "action.primary-text", S + "action.primary-bg-hover", "Primary button: hover", "AA"),
    (S + "action.primary-text", S + "action.primary-bg-active", "Primary button: pressed", "AA"),
    (S + "action.primary-text", "component.button.shine-glow", "Shiny CTA: white label where the hover glow sits", "AA"),
    (S + "action.primary-text", "component.button.shine-sheen", "Shiny CTA: white label where the hover sheen sits", "AA"),
    ("component.button.shine-accent", S + "surface.page", "Shiny CTA: travelling edge on white (decorative; the pink fill is the boundary)", "none"),
    (S + "action.secondary-text", S + "surface.page", "Secondary button", "AA"),
    (S + "action.secondary-text", S + "action.secondary-bg-hover", "Secondary button: hover", "AA"),
    (S + "action.secondary-border", S + "surface.page", "Secondary button border", "ui"),
    (S + "text.on-brand", P + "orange.600", "White text at the orange end of the deep gradient", "AA"),
    (S + "text.on-brand", "#D01C38", "White text at the midpoint of the deep gradient", "AA"),
    (S + "text.inverse", S + "surface.inverse", "White text on ink-900", "AA"),
    (S + "text.inverse-muted", S + "surface.inverse", "Muted text on ink-900", "AA"),
    (S + "text.inverse-brand", S + "surface.inverse", "Links on ink-900", "AA"),
    (S + "text.inverse-highlight", S + "surface.inverse", "Amber accent text on ink-900", "AA"),
    (S + "text.inverse", "scrim-on-white", "Hero text over the scrim, worst case (pure-white photo area)", "AA"),
    ("component.place-index.text-inactive", "index-scrim-on-white", "Place index, inactive place over the hero's bottom scrim (>= 70% ink), worst case", "AA"),
    ("component.nav.overlay-link", "scrim-on-white", "Transparent nav: white links over the 62% nav band, worst case (white sky)", "AA"),
    (S + "accent.badge-text", S + "accent.badge-bg", "Offer badge: ink on amber", "AA"),
    (S + "feedback.error-text", S + "surface.page", "Error message on white", "AA"),
    (S + "feedback.error-text", S + "feedback.error-bg", "Error alert", "AA"),
    (S + "feedback.error-border", S + "surface.page", "Error input border", "ui"),
    (S + "feedback.success-text", S + "surface.page", "Success message on white", "AA"),
    (S + "feedback.success-text", S + "feedback.success-bg", "Success alert", "AA"),
    (S + "feedback.warning-text", S + "feedback.warning-bg", "Warning alert", "AA"),
    (S + "feedback.info-text", S + "feedback.info-bg", "Info alert", "AA"),
    (S + "border.strong", S + "surface.page", "Input border on white", "ui"),
    (S + "border.strong", S + "surface.subtle", "Input border on blush", "ui"),
    (S + "focus.ring", S + "surface.page", "Focus ring on white", "ui"),
    (S + "focus.ring", S + "surface.subtle", "Focus ring on blush", "ui"),
    (S + "focus.ring", S + "action.primary-bg", "Focus ring touching the pink fill: NOT ALLOWED, so rings always sit 2px off with a page-coloured gap", "none"),
    (S + "focus.ring-inverse", S + "surface.inverse", "Focus ring on ink-900", "ui"),
    (P + "pink.500", S + "surface.page", "Logo pink as display text, >=24px only", "large"),
    (P + "orange.500", S + "surface.page", "Logo orange as display text, >=24px only", "large"),
    (P + "pink.500", S + "surface.page", "Logo pink as body text: NOT ALLOWED", "none"),
    (P + "orange.500", S + "surface.page", "Logo orange as body text: NOT ALLOWED", "none"),
    (P + "pink.500", S + "surface.inverse", "Logo pink on ink-900 (4.496): large text only", "large"),
    (P + "amber.400", S + "surface.page", "Logo amber as text or icon on white: NOT ALLOWED", "none"),
    (S + "text.on-brand", P + "pink.500", "White on raw logo pink: large text only", "large"),
    (S + "text.on-brand", P + "orange.500", "White on raw logo orange: large text only", "large"),
    (S + "text.on-brand", "#FF6537", "White on the lightest stop of the logo gradient: NOT ALLOWED", "none"),
    (S + "text.disabled", S + "action.disabled-bg", "Disabled button text (exempt, recorded only)", "none"),
]
NEED = {"AA": 4.5, "large": 3.0, "ui": 3.0, "none": 0}


def colour(ref):
    if ref == "scrim-on-white":
        return over(resolve(lookup("semantic.surface.scrim")), "#FFFFFF")
    if ref == "index-scrim-on-white":  # hero scrim runs 0.62 -> 0.75 over the bottom 30%; the index sits in its last 120px
        return over("rgba(27, 27, 27, 0.70)", "#FFFFFF")
    return ref if ref.startswith("#") else resolve(lookup(ref))


def short(ref):
    return ref.replace("semantic.", "").replace("primitive.color.", "")


def contrast_table():
    rows, failures = [], []
    for fg, bg, use, req in PAIRS:
        f, b = colour(fg), colour(bg)
        r = ratio(f, b)
        aa_text, aa_large = r >= 4.5, r >= 3.0
        verdict = ("Pass" if r >= NEED[req] else "FAIL") if req != "none" else "Not used for this"
        if req != "none" and r < NEED[req]:
            failures.append((use, r))
        rows.append(f"| {use} | `{short(fg)}` {f} | `{short(bg)}` {b} | {r:.2f}:1 | "
                    f"{'Yes' if aa_text else 'No'} | {'Yes' if aa_large else 'No'} | {req} | {verdict} |")
    head = ("| Use | Foreground | Background | Ratio | AA text 4.5 | AA large/UI 3.0 | Required | Result |\n"
            "|---|---|---|---|---|---|---|---|")
    return head + "\n" + "\n".join(rows), failures


def build_css():
    out = ["/* Citrine Hotels and Resorts design tokens. GENERATED from tokens.json by build_tokens.py. Do not edit by hand. */",
           ":root {"]
    for layer in ("primitive", "semantic", "component"):
        out.append(f"\n  /* ---- {layer} ---- */")
        for path, leaf in leaves(tokens[layer], (layer,)):
            out.append(f"  {var_name(path)}: {to_css(leaf['$value'])};")
    out.append("}\n")
    # Reduced motion: keep instant/fast (colour and opacity only); everything that moves collapses to 0.
    # Crossfades stay as a short opacity change (the index still switches places); everything that moves collapses to 0.
    soft = {"crossfade": "160ms", "crossfade-manual": "160ms"}
    still = [f"--duration-{k}: {soft.get(k, '0ms')};" for k in tokens["primitive"]["duration"] if not k.startswith("$") and k not in ("instant", "fast")]
    still += ["--hero-settle-scale: 1;", "--hero-drift-scale: 1;", "--hero-frame-scale: 1;"]
    still += [f"--stagger-{k}: 0ms;" for k in tokens["primitive"]["stagger"] if not k.startswith("$")]
    still += ["--motion-reveal-distance: 0px;"]
    out.append("@media (prefers-reduced-motion: reduce) {\n  :root {\n    " + "\n    ".join(still) + "\n  }\n}\n")
    return "\n".join(out)


# ---- Tailwind v4 theme ----
# Tailwind namespaces that would collide with tokens.css names (--radius-lg, --shadow-md, --breakpoint-sm ...)
# or let generic defaults in (--color-red-500 ...) are reset with `initial`, then refilled from semantic tokens.
TW_RESETS = ["color", "text", "leading", "tracking", "radius", "shadow", "ease", "breakpoint"]
TW_COLOUR_GROUPS = {"text": "fg", "surface": "surface", "border": "line", "action": "action",
                    "focus": "focus", "feedback": "feedback", "accent": "accent"}
TW_RADIUS = {"tag": "primitive.radius.sm", "input": "component.input.radius", "tile": "component.gallery.radius",
             "card": "component.card.radius", "enquiry": "component.enquiry.radius", "dock": "component.enquiry.dock-radius",
             "button": "component.button.radius", "badge": "component.badge.radius"}
TW_SHADOW = {"card": "component.card.shadow", "card-hover": "component.card.shadow-hover",
             "dropdown": "primitive.shadow.md", "enquiry": "component.enquiry.shadow"}


def ref(dotted):
    return f"var({var_name(tuple(dotted.split('.')))})"


def tw_theme():
    t = {}  # ordered: theme key -> value
    for group, prefix in TW_COLOUR_GROUPS.items():
        for path, leaf in leaves(tokens["semantic"][group], ("semantic", group)):
            v = resolve(leaf["$value"])
            if isinstance(v, str) and (v.startswith("#") or v.startswith("rgba")):  # skips gradients, widths
                t[f"--color-{prefix}-{path[-1]}"] = ref(".".join(path))
    # Families: the semantic --font-display etc. already sit in Tailwind's --font-* namespace,
    # so the theme key points at what the semantic token points at (same value, no var(--x) -> --x cycle).
    for path, leaf in leaves(tokens["semantic"]["font"], ("semantic", "font")):
        t[f"--font-{path[-1]}"] = to_css(leaf["$value"])
    t["--font-sans"] = ref("primitive.font.family.sans")
    t["--font-serif"] = ref("primitive.font.family.serif")
    for k in tokens["primitive"]["font"]["size"]:
        if not k.startswith("$"):
            t[f"--text-{k}"] = ref(f"primitive.font.size.{k}")
    for path, _ in leaves(tokens["semantic"]["type"], ("semantic", "type")):
        name = path[-1]
        if name.endswith("-size"):
            role = name[:-5]
            t[f"--text-{role}"] = ref(f"semantic.type.{name}")
            for suffix, prop in (("leading", "line-height"), ("tracking", "letter-spacing"), ("weight", "font-weight")):
                if f"{role}-{suffix}" in tokens["semantic"]["type"]:
                    t[f"--text-{role}--{prop}"] = ref(f"semantic.type.{role}-{suffix}")
    for k in tokens["primitive"]["font"]["line-height"]:
        if not k.startswith("$"):
            t[f"--leading-{k}"] = ref(f"primitive.font.line-height.{k}")
    for k in tokens["primitive"]["font"]["tracking"]:
        if not k.startswith("$"):
            t[f"--tracking-{k}"] = ref(f"primitive.font.tracking.{k}")
    t["--spacing"] = ref("primitive.space.1")  # p-4 = 4 x space-1 = space-4: the scales line up
    for k, d in TW_RADIUS.items():
        t[f"--radius-{k}"] = ref(d)
    for k, d in TW_SHADOW.items():
        t[f"--shadow-{k}"] = ref(d)
    for k in tokens["primitive"]["easing"]:
        if not k.startswith("$"):
            t[f"--ease-{k}"] = ref(f"primitive.easing.{k}")
    for k, leaf in tokens["primitive"]["breakpoint"].items():
        if not k.startswith("$"):
            t[f"--breakpoint-{k}"] = leaf["$value"]  # literal: media queries cannot read var()
    t["--container-page"] = ref("primitive.layout.container-max")
    t["--container-narrow"] = ref("primitive.layout.container-narrow")
    return t


def build_tw(theme):
    out = ["/* Citrine Tailwind v4 theme. GENERATED from tokens.json by build_tokens.py. Do not edit by hand.",
           "   Import AFTER tailwindcss and tokens.css. Values point at tokens.css variables; only breakpoints are literal. */",
           "@theme inline {"]
    out += [f"  --{ns}-*: initial;" for ns in TW_RESETS]
    out.append("")
    out += [f"  {k}: {v};" for k, v in theme.items()]
    out.append("}\n")
    return "\n".join(out)


def check_tw(theme):
    css_vals = {var_name(p): to_css(l["$value"]) for layer in ("primitive", "semantic", "component")
                for p, l in leaves(tokens[layer], (layer,))}
    for k, v in theme.items():
        assert v != f"var({k})", f"{k} references itself"
        m = re.fullmatch(r"var\((--[\w-]+)\)", v)
        if m:
            assert m.group(1) in css_vals, f"{k} points at missing tokens.css variable {m.group(1)}"
        if k in css_vals:  # Tailwind will also write this name to :root, so it must agree with tokens.css
            assert css_vals[k] == v, f"{k}: tailwind {v} != tokens.css {css_vals[k]}"


if __name__ == "__main__":
    # self-check: token names must be unique once flattened, or a CSS variable would silently win
    names = [var_name(p) for layer in ("primitive", "semantic", "component") for p, _ in leaves(tokens[layer], (layer,))]
    dupes = {n for n in names if names.count(n) > 1}
    assert not dupes, f"duplicate CSS variable names: {dupes}"
    assert abs(ratio("#FFFFFF", "#000000") - 21) < 1e-9 and abs(ratio("#777777", "#FFFFFF") - 4.48) < 0.01
    if "--check" not in sys.argv:
        (HERE / "tokens.css").write_text(build_css(), encoding="utf-8")
        print(f"wrote tokens.css ({len(names)} tokens)")
    theme = tw_theme()
    check_tw(theme)
    if "--check" not in sys.argv:
        (HERE / "tailwind-theme.css").write_text(build_tw(theme), encoding="utf-8")
        print(f"wrote tailwind-theme.css ({len(theme)} theme keys)")
    table, failures = contrast_table()
    print(table)
    if failures:
        print("\nFAILED:", failures)
        sys.exit(1)
