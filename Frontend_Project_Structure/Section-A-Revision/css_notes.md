# Css Notes

---

## 1. Explain the CSS box model with a diagram

The CSS box model describes how elements are structured and spaced in a webpage. Every HTML element is considered as a rectangular box consisting of:

* **Content** – The actual text or image.
* **Padding** – Space between content and border.
* **Border** – Surrounds the padding and content.
* **Margin** – Space outside the border

### Diagram Representation:

```
+---------------------------+
|          Margin           |
|  +---------------------+  |
|  |       Border        |  |
|  |  +---------------+  |  |
|  |  |    Padding    |  |  |
|  |  |  +---------+  |  |  |
|  |  |  | Content |  |  |  |
|  |  |  +---------+  |  |  |
|  |  +---------------+  |  |
|  +---------------------+  |
+---------------------------+
```

By default, the total width of an element is:

```
Total width = content + padding + border + margin
```

---

## 2. What is CSS specificity and how is it calculated?

CSS specificity determines which CSS rule is applied when multiple rules target the same element.

Specificity is calculated based on four levels:

1. **Inline styles** – Highest priority
2. **IDs**
3. **Classes, attributes, pseudo-classes**
4. **Elements and pseudo-elements**

Specificity value format:
`(inline, IDs, classes, elements)`

Example:

```css
#header { color: red; }
.main { color: blue; }
p { color: green; }
```

Specificity values:

* `#header` → (0,1,0,0)
* `.main` → (0,0,1,0)
* `p` → (0,0,0,1)

The rule with the highest specificity wins.

---

## 3. Difference between margin and padding with visual examples

**Margin:**

* Space outside the border.
* Creates space between elements.

**Padding:**

* Space inside the border.
* Creates space between content and border.

### Visual Example:

```
[ Margin ]
   [ Border ]
      [ Padding ]
         Content
```

Example:

```css
div {
  margin: 20px;
  padding: 20px;
  border: 2px solid black;
}
```

* `margin: 20px;` → space outside the element.
* `padding: 20px;` → space inside the element around the content.

---

## 4. How does position: relative vs absolute work?

### position: relative

* The element is positioned relative to its normal position.
* Space is still reserved in the document layout.
* You can move it using `top`, `right`, `bottom`, `left`.

Example:

```css
div {
  position: relative;
  top: 10px;
  left: 20px;
}
```

### position: absolute

* The element is removed from normal document flow.
* Positioned relative to the nearest positioned ancestor.
* If no positioned ancestor exists, it is positioned relative to the `<body>`.

Example:

```css
div {
  position: absolute;
  top: 0;
  right: 0;
}
```

---

## 5. What is the difference between display: none and visibility: hidden?

**display: none**

* The element is completely removed from the layout.
* It does not take up any space.
* It is not visible.

**visibility: hidden**

* The element is invisible.
* It still takes up space in the layout.

Example:

```css
display: none;      /* removed from layout */
visibility: hidden; /* hidden but space remains */
```

---

## 6. How do you center elements horizontally and vertically?

### 1. Center Horizontally (Block Element)

```css
div {
  width: 200px;
  margin: 0 auto;
}
```

### 2. Center Using Flexbox (Horizontal + Vertical)

```css
.parent {
  display: flex;
  justify-content: center;  /* horizontal */
  align-items: center;      /* vertical */
  height: 100vh;
}
```

### 3. Center Using Grid

```css
.parent {
  display: grid;
  place-items: center;
  height: 100vh;
}
```

Flexbox and Grid are the most modern and recommended methods for centering elements.

---

