# ブランド要約

## ブランドカラー

- Primary: `#00CBB5`
- Primary Strong: `#00A593`
- Primary Soft: `#E6FAF7`
- Accent / CTA End: `#FF5270`
- CTA Start: `#FFBCAC`
- Main Text: `#1F2C3E`
- Strong Text: `#1F2937`
- Surface: `#FFFFFF`
- Surface Subtle: `#F9FAFB`
- Border: `#E5E7EB`

## 色の使い方

- 通常の primary action は `Primary` を使います。
- CTA gradient は特別に強く見せたいアクションだけに使います。
- 補助背景や前向きなハイライトは `Primary Soft` を使います。
- neutral surface を基本にして、色は意味がある場所だけに使います。

## Typography

- フォントは `Noto Sans JP`
- Desktop title の基準は `24px / 700`
- Desktop body の基準は `16px / 400`
- Button などの CTA 系は `14px` または `18px` の bold

## Spacing

- 標準 gap / padding: `16px`
- compact: `8px`, `12px`
- card 標準 padding: `24px`
- roomy card: `32px`
- desktop section vertical padding: `64px`
- desktop section horizontal padding: `80px`

## Radius

- Button / Input: `8px`
- Standard Card: `16px`
- Large Mock / Large Surface: `20px`
- Badge / Avatar: `9999px`

## Shadow

- Card / Table: `0 4px 16px rgba(31, 44, 62, 0.06)`
- Modal / Form Card: `0 8px 24px rgba(31, 44, 62, 0.08)`
- Large Mock: `0 24px 80px rgba(31, 44, 62, 0.10)`
- CTA Button: `0 6px 20px rgba(255, 82, 112, 0.35)`

## 主要コンポーネントの割り当て

- Button
通常 primary は green、特別な CTA だけ gradient

- Card
`radius/lg`, `shadow/sm`, `padding 24px`, `gap 12px`

- Input
`radius/sm`, neutral border, focus で brand green

- Modal
`radius/lg`, `shadow/md`

- Table
neutral border 基本、必要なら `shadow/sm`

## 出典

- Brand Asset
- Common Design System
- App Component
- Web Component
- Illustration Guide
- Font Awesome 7

詳細な node 情報は `sources/` を参照してください。
