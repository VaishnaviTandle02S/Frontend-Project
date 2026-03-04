
---

# C.2 CSS Interview Questions (Basic Level)

---

## 1. What is CSS and what does it stand for?

CSS stands for **Cascading Style Sheets**.
It is used to style and design HTML elements, including layout, colors, fonts, spacing, and responsiveness.

---

## 2. What are the different ways to apply CSS to HTML?

There are three main ways:

1. Inline CSS
2. Internal CSS
3. External CSS

---

## 3. What is the difference between inline, internal, and external CSS?

### Inline CSS

Applied directly inside an HTML element using the `style` attribute.

```html id="c1x9sd"
<p style="color: red;">Hello</p>
```

### Internal CSS

Written inside a `<style>` tag in the `<head>` section.

```html id="c2y8rt"
<style>
  p { color: red; }
</style>
```

### External CSS

Written in a separate `.css` file and linked using `<link>`.

```html id="c3z7pl"
<link rel="stylesheet" href="styles.css">
```

External CSS is recommended for large projects.

---

## 4. What are CSS selectors? List different types.

CSS selectors are patterns used to select and style HTML elements.

Types of selectors:

* Element selector
* Class selector
* ID selector
* Universal selector
* Group selector
* Descendant selector
* Child selector
* Attribute selector
* Pseudo-class selector
* Pseudo-element selector

---

## 5. What is the universal selector (*)?

The universal selector `*` selects all elements on the page.

Example:

```css id="c4k2jd"
* {
  margin: 0;
  padding: 0;
}
```

It is often used for resetting default styles.

---

## 6. What are class selectors and id selectors?

### Class Selector

Selects elements with a specific class.

```css id="c5m3lp"
.box {
  color: blue;
}
```

### ID Selector

Selects a single element with a specific ID.

```css id="c6n4qw"
#header {
  background: black;
}
```

---

## 7. What is the difference between class and id in CSS?

* A class can be used multiple times.
* An id must be unique within a page.
* ID selectors have higher specificity than class selectors.

---

## 8. What are pseudo-classes? Give 5 examples.

Pseudo-classes define a special state of an element.

Examples:

* `:hover`
* `:active`
* `:focus`
* `:first-child`
* `:nth-child()`

Example:

```css id="c7p5vx"
a:hover {
  color: red;
}
```

---

## 9. What are pseudo-elements? Give examples.

Pseudo-elements style specific parts of an element.

Examples:

* `::before`
* `::after`
* `::first-letter`
* `::first-line`

Example:

```css id="c8q6mz"
p::first-letter {
  font-size: 2em;
}
```

---

## 10. What is the difference between :hover and :active?

* `:hover` applies when the mouse pointer is over an element.
* `:active` applies when the element is being clicked.

Example:

```css id="c9r7st"
button:hover {
  background: blue;
}

button:active {
  background: red;
}
```

---------------------------------------------------------------------------------

# C.2 CSS Interview Questions

## Intermediate Level – Box Model & Layout

---

## 11. What is the CSS box model? Explain all components.

The CSS box model describes how elements are structured and spaced on a webpage.

It consists of four parts:

1. **Content** – The actual text or image inside the element.
2. **Padding** – Space between content and border.
3. **Border** – Surrounds the padding and content.
4. **Margin** – Space outside the border.

Total width calculation:

```
Total Width = Content + Padding + Border + Margin
```

---

## 12. What is the difference between margin and padding?

* **Margin**: Space outside the border. It separates elements from each other.
* **Padding**: Space inside the border. It creates space between content and border.

Margin affects spacing between elements, while padding affects spacing within an element.

---

## 13. What is margin collapse and when does it occur?

Margin collapse occurs when vertical margins of adjacent block-level elements overlap.

It happens when:

* Two block elements are stacked vertically.
* A parent and its first/last child share margins.

The larger margin value is applied instead of adding both margins.

---

## 14. What is `box-sizing: border-box` and why is it useful?

`box-sizing: border-box` includes padding and border inside the element’s total width and height.

Example:

```css id="bx1a2b"
div {
  box-sizing: border-box;
}
```

It is useful because:

* It makes layout calculations easier.
* Width remains fixed even if padding or border is added.

---

## 15. What is the default value of box-sizing?

The default value is:

```
content-box
```

In this mode, padding and border are added outside the specified width and height.

---

## 16. What is the difference between content-box and border-box?

### content-box

* Default value.
* Width = content only.
* Padding and border increase total size.

### border-box

* Width includes content + padding + border.
* Total size remains fixed.

Border-box is commonly preferred for modern layouts.

---

## 17. What are the different display property values? Explain each.

Common `display` values:

* **block** – Takes full width and starts on new line.
* **inline** – Takes only needed width and does not start on new line.
* **inline-block** – Inline but allows width/height.
* **none** – Removes element from layout.
* **flex** – Enables flexbox layout.
* **grid** – Enables grid layout.

---

## 18. What is the difference between `display: none` and `visibility: hidden`?

* `display: none`

  * Element is removed from layout.
  * Does not take space.

* `visibility: hidden`

  * Element is invisible.
  * Still takes space in layout.

---

## 19. What is `display: inline-block` used for?

`inline-block` allows elements to:

* Sit inline with other elements.
* Have width and height applied.
* Maintain margin and padding.

It is commonly used for buttons and navigation items.

---

## 20. What is the difference between block and inline-block elements?

### Block

* Takes full width.
* Starts on new line.
* Width and height can be set.

### Inline-block

* Does not start on new line.
* Takes only necessary width.
* Width and height can be set.

Block elements stack vertically, while inline-block elements can sit next to each other.

--------------------------------------------------------------------------------


# C.2 CSS Interview Questions

## Intermediate Level – Positioning & Specificity

---

## 21. What is CSS specificity and how is it calculated?

CSS specificity determines which CSS rule is applied when multiple rules target the same element.

Specificity is calculated based on four categories:

* Inline styles
* IDs
* Classes, attributes, pseudo-classes
* Elements and pseudo-elements

It is represented as:

```text
(inline, id, class, element)
```

The rule with the higher specificity value is applied.

---

## 22. What is the specificity value of inline styles, ids, classes, and elements?

Specificity values:

* Inline styles → (1,0,0,0)
* ID selectors → (0,1,0,0)
* Class selectors → (0,0,1,0)
* Element selectors → (0,0,0,1)

Example:

```css id="sp1a2b"
#header { color: red; }   /* Higher specificity */
.title { color: blue; }
p { color: green; }
```

ID selector overrides class and element selectors.

---

## 23. What is the cascade in CSS?

The cascade determines which CSS rule is applied when multiple rules match an element.

It follows this order:

1. Importance (`!important`)
2. Specificity
3. Source order (last rule wins)

The cascade ensures consistent styling when multiple rules conflict.

---

## 24. What does `!important` do and why should it be avoided?

`!important` overrides all other normal CSS rules regardless of specificity.

Example:

```css id="sp2c3d"
p {
  color: red !important;
}
```

It should be avoided because:

* It breaks normal cascading behavior.
* Makes debugging difficult.
* Leads to messy and hard-to-maintain CSS.

It should only be used in rare cases.

---

## 25. What are the different position values in CSS?

The main position values are:

* `static`
* `relative`
* `absolute`
* `fixed`
* `sticky`

---

## 26. What is the difference between `position: relative` and `position: absolute`?

### position: relative

* Positioned relative to its normal position.
* Space is still reserved in layout.
* Can be moved using top, left, right, bottom.

### position: absolute

* Removed from normal document flow.
* Positioned relative to the nearest positioned ancestor.
* Does not reserve space in layout.

---

## 27. What is `position: fixed` and when is it used?

`position: fixed` positions an element relative to the viewport.

* It stays in the same place even when scrolling.
* It is commonly used for navigation bars, chat buttons, and sticky headers.

Example:

```css id="sp3e4f"
.header {
  position: fixed;
  top: 0;
}
```

---

## 28. What is `position: sticky` and how does it work?

`position: sticky` behaves like relative until a scroll threshold is reached, then behaves like fixed.

Example:

```css id="sp4g5h"
.nav {
  position: sticky;
  top: 0;
}
```

It sticks to the top when scrolling down but remains within its parent container.

---

## 29. What is z-index and when does it work?

`z-index` controls the stacking order of positioned elements.

* Higher value appears on top.
* Lower value appears behind.
* It only works on positioned elements (not static).

Example:

```css id="sp5i6j"
.box {
  position: absolute;
  z-index: 10;
}
```

---

## 30. What is a stacking context in CSS?

A stacking context is a hierarchy that determines how elements stack on top of each other.

It is created when:

* An element has position with z-index.
* An element has opacity less than 1.
* An element has transform, filter, or certain other properties.

Elements inside a stacking context are stacked relative to that context, not the entire page.

-------------------------------------------------------------------------------


# C.2 CSS Interview Questions

## Advanced Level – Units & Responsive

---

## 31. What are the different CSS units? Explain px, %, em, rem, vh, vw.

CSS units are used to define sizes such as width, height, margin, and font-size.

* **px (pixels)** – Absolute unit. Fixed size.
* **% (percentage)** – Relative to parent element.
* **em** – Relative to the font-size of the parent element.
* **rem** – Relative to the root (`html`) font-size.
* **vh (viewport height)** – 1vh = 1% of viewport height.
* **vw (viewport width)** – 1vw = 1% of viewport width.

---

## 32. What is the difference between em and rem?

* **em** is relative to the font-size of its parent element.
* **rem** is relative to the root (`html`) font-size.

Example:

```css id="u1a2b3"
html {
  font-size: 16px;
}

div {
  font-size: 2rem; /* 32px */
}
```

`rem` provides more consistent sizing because it avoids nesting issues.

---

## 33. When should you use relative units vs absolute units?

* Use **relative units** (`%`, em, rem, vh, vw) for responsive design.
* Use **absolute units** (`px`) for fixed layouts or borders.

Relative units are preferred in modern responsive web design.

---

## 34. What are viewport units (vh, vw, vmin, vmax)?

Viewport units are relative to the browser window size.

* **vh** – 1% of viewport height.
* **vw** – 1% of viewport width.
* **vmin** – 1% of the smaller viewport dimension.
* **vmax** – 1% of the larger viewport dimension.

Example:

```css id="u2c3d4"
div {
  height: 100vh;
}
```

---

## 35. What are media queries and how do they work?

Media queries allow CSS to apply styles based on device characteristics like screen width.

Example:

```css id="u3e4f5"
@media (max-width: 768px) {
  body {
    background: lightgray;
  }
}
```

They enable responsive design by applying different styles for different screen sizes.

---

## 36. What is mobile-first approach in responsive design?

Mobile-first means designing for small screens first and then adding styles for larger screens using `min-width`.

Example:

```css id="u4g5h6"
@media (min-width: 768px) {
  body {
    font-size: 18px;
  }
}
```

It improves performance and ensures better usability on mobile devices.

---

## 37. What is the difference between min-width and max-width in media queries?

* **min-width** applies styles when the screen is wider than the specified value.
* **max-width** applies styles when the screen is smaller than the specified value.

`min-width` is commonly used in mobile-first design.

---

## 38. What are CSS variables (custom properties) and how do you use them?

CSS variables store reusable values using `--` syntax.

Example:

```css id="u5i6j7"
:root {
  --primary-color: blue;
}

button {
  background: var(--primary-color);
}
```

They make styling easier to maintain and update.

---

## 39. What is the calc() function in CSS?

The `calc()` function performs calculations in CSS.

Example:

```css id="u6k7l8"
div {
  width: calc(100% - 50px);
}
```

It allows combining different units dynamically.

---

## 40. What are CSS preprocessors (Sass, Less)? What advantages do they offer?

CSS preprocessors are tools that extend CSS with additional features.

Examples:

* Sass
* Less

Advantages:

* Variables
* Nesting
* Mixins
* Functions
* Better code organization
* Reusability
* Cleaner and maintainable CSS

They compile into standard CSS before being used in browsers.

---



