
---

# C.1 HTML Interview Questions (Basic Level)

---

## 1. What is HTML and what does it stand for?

HTML stands for **HyperText Markup Language**.
It is the standard markup language used to create and structure content on the web.
HTML defines elements such as headings, paragraphs, links, images, and forms to display content in browsers.

---

## 2. What is the purpose of `<!DOCTYPE html>`?

`<!DOCTYPE html>` declares the document as an HTML5 document.

It ensures that the browser renders the page in **standards mode**, which provides consistent and correct behavior across browsers.

---

## 3. What is the difference between HTML elements and HTML tags?

* **HTML Tag**: The opening and closing parts written inside angle brackets (e.g., `<p>` and `</p>`).
* **HTML Element**: The complete structure including the opening tag, content, and closing tag.

Example:

```html
<p>This is a paragraph</p>
```

Here:

* `<p>` and `</p>` are tags.
* The entire line is an element.

---

## 4. What is the difference between `<div>` and `<span>`?

* `<div>` is a **block-level** element.

  * Takes full width.
  * Starts on a new line.
* `<span>` is an **inline** element.

  * Takes only necessary width.
  * Does not start on a new line.

`<div>` is used for layout grouping, while `<span>` is used for styling small portions of text.

---

## 5. What are semantic HTML elements? Give 5 examples.

Semantic HTML elements clearly describe their meaning and purpose in the document.

Examples:

* `<header>`
* `<footer>`
* `<article>`
* `<section>`
* `<nav>`

They improve readability, accessibility, and SEO.

---

## 6. What is the difference between `<section>` and `<article>`?

* `<section>` is used to group related content within a webpage.
* `<article>` represents independent, self-contained content that can stand alone (like blog posts or news articles).

---

## 7. When should you use `<header>`, `<main>`, and `<footer>`?

* `<header>`: Used for introductory content or navigation.
* `<main>`: Contains the main content of the webpage.
* `<footer>`: Contains footer information such as copyright, links, or contact details.

---

## 8. What is the purpose of the `<nav>` element?

The `<nav>` element is used to define a section containing navigation links.
It helps structure menus and improves accessibility and SEO.

---

## 9. What is the difference between block-level and inline elements?

**Block-level elements:**

* Start on a new line.
* Take full width.
* Example: `<div>`, `<p>`, `<h1>`

**Inline elements:**

* Do not start on a new line.
* Take only necessary width.
* Example: `<span>`, `<a>`, `<strong>`

---

## 10. What are void elements or self-closing tags in HTML? Give examples.

Void elements are HTML elements that do not have closing tags because they do not contain content.

Examples:

* `<br>`
* `<hr>`
* `<img>`
* `<input>`
* `<meta>`

They are self-contained and do not require a closing tag.

---


Below is the content formatted for your **html.md** file.
Only questions and answers — clean Markdown format.

----------------------------------------------------------------------------------

# C.1 HTML Interview Questions (Intermediate Level)

---

## 11. What is the difference between `id` and `class` attributes?

* `id` is unique and can be used only once per page.
* `class` can be used multiple times on different elements.

`id` is typically used for unique elements, while `class` is used for grouping multiple elements for styling or scripting.

---

## 12. What are data attributes (`data-*`) and when would you use them?

Data attributes allow you to store custom data directly in HTML elements using the format:

```html id="p2ks9a"
<div data-user-id="101"></div>
```

They are used when:

* You need to store extra information in elements.
* You want to access custom data using JavaScript.
* You want valid, standard-compliant custom attributes.

---

## 13. What is the purpose of the `alt` attribute in images?

The `alt` attribute provides alternative text for an image.

It is important because:

* It improves accessibility for screen readers.
* It displays text if the image fails to load.
* It improves SEO.

Example:

```html id="8fj3kd"
<img src="image.jpg" alt="Profile picture of John">
```

---

## 14. What is the difference between `<strong>` and `<b>`, `<em>` and `<i>`?

* `<strong>` gives semantic importance and is typically displayed in bold.

* `<b>` only makes text bold without adding meaning.

* `<em>` adds emphasis and is typically italicized.

* `<i>` only italicizes text without semantic meaning.

Semantic tags (`<strong>`, `<em>`) are preferred for accessibility and SEO.

---

## 15. What are meta tags and why are they important?

Meta tags provide metadata about an HTML document.

They are placed inside the `<head>` section and are not visible on the page.

They are important because:

* They define character encoding.
* They help with SEO.
* They control page behavior in browsers.

Example:

```html id="qk39d1"
<meta charset="UTF-8">
<meta name="description" content="HTML interview questions">
```

---

## 16. What is the viewport meta tag and why is it crucial for responsive design?

The viewport meta tag controls how a webpage is displayed on mobile devices.

Example:

```html id="2lm9ax"
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

It is crucial because:

* It ensures proper scaling on mobile devices.
* It makes responsive design work correctly.

---

## 17. What is the difference between `<link>` and `<script>` tags?

* `<link>` is used to link external resources like CSS files.
* `<script>` is used to include JavaScript code.

Example:

```html id="d92ksl"
<link rel="stylesheet" href="styles.css">
<script src="script.js"></script>
```

---

## 18. What are the different input types in HTML5? List at least 8.

Common HTML5 input types:

* text
* password
* email
* number
* date
* time
* checkbox
* radio
* file
* url
* range
* color

---

## 19. What is the purpose of the `name` attribute in form inputs?

The `name` attribute identifies form data when it is submitted to the server.

Without `name`, the input value will not be sent in form submission.

Example:

```html id="a82kjs"
<input type="text" name="username">
```

---

## 20. What is the difference between GET and POST methods in forms?

**GET:**

* Sends data in the URL.
* Limited data size.
* Used for retrieving data.

**POST:**

* Sends data in the request body.
* No size limitation.
* Used for submitting sensitive or large data.

---

## 21. What is the purpose of `<label>` and how should it be associated with inputs?

The `<label>` element describes an input field.

It improves accessibility and user experience.

It should be associated using the `for` attribute:

```html id="k3j82d"
<label for="email">Email</label>
<input type="email" id="email">
```

The `for` value must match the input’s `id`.

---

## 22. What are `required`, `pattern`, `min`, `max` attributes used for?

These attributes provide form validation:

* `required` → Makes the field mandatory.
* `pattern` → Defines a regular expression for validation.
* `min` → Minimum value allowed.
* `max` → Maximum value allowed.

Example:

```html id="z72kfa"
<input type="number" min="1" max="10" required>
```

---

## 23. What is the purpose of `placeholder` vs `value` attributes?

* `placeholder` shows a temporary hint inside the input field.
* `value` sets a default value for the input.

Example:

```html id="k29dlf"
<input type="text" placeholder="Enter your name">
<input type="text" value="John">
```

---

## 24. What is the difference between `<button>`, `<input type="button">`, and `<input type="submit">`?

* `<button>`: Flexible button that can contain text or HTML.
* `<input type="button">`: Simple clickable button.
* `<input type="submit">`: Submits the form data.

Example:

```html id="x9dk31"
<button>Click Me</button>
<input type="button" value="Click Me">
<input type="submit" value="Submit">
```

---

## 25. What is the `target` attribute in anchor tags? What is `target="_blank"` and what security concern does it have?

The `target` attribute specifies where to open the linked document.

`target="_blank"` opens the link in a new tab.

Security concern:
It can expose the page to a vulnerability called "tabnabbing".

To prevent this, use:

```html id="m92ksd"
<a href="https://example.com" target="_blank" rel="noopener noreferrer">
```

This prevents the new page from accessing the original page via `window.opener`.

----------------------------------------------------------------------------------

# C.1 HTML Interview Questions (Advanced Level)

---

## 26. What is the purpose of ARIA attributes in HTML?

ARIA stands for **Accessible Rich Internet Applications**.

ARIA attributes improve accessibility by providing additional information to assistive technologies like screen readers.

They help:

* Describe roles of elements.
* Indicate states and properties.
* Improve navigation for users with disabilities.

Example:

```html
<button aria-label="Close menu">X</button>
```

---

## 27. How do you make HTML forms accessible?

To make forms accessible:

* Use `<label>` properly associated with inputs.
* Provide meaningful `aria-*` attributes if needed.
* Use semantic HTML elements.
* Ensure keyboard accessibility.
* Use clear error messages.
* Maintain proper color contrast.
* Use fieldsets and legends for grouped inputs.

Example:

```html
<label for="email">Email</label>
<input type="email" id="email" required>
```

---

## 28. What is the difference between `<script>`, `<script defer>`, and `<script async>`?

### `<script>`

* Blocks HTML parsing.
* Executes immediately when encountered.

### `<script defer>`

* Downloads in parallel.
* Executes after HTML parsing is complete.
* Maintains execution order.

### `<script async>`

* Downloads in parallel.
* Executes as soon as downloaded.
* Does not guarantee order.

---

## 29. What are HTML entities and when do you need them? Give examples.

HTML entities are special codes used to display reserved or special characters.

They are needed when:

* Displaying reserved symbols.
* Showing special characters not on the keyboard.

Examples:

* `&lt;` → `<`
* `&gt;` → `>`
* `&amp;` → `&`
* `&copy;` → ©
* `&nbsp;` → non-breaking space

Example:

```html
<p>5 &lt; 10</p>
```

---

## 30. What is the purpose of `<picture>` element and how is it different from `<img>`?

The `<picture>` element allows multiple image sources for responsive design.

It enables:

* Different images for different screen sizes.
* Better performance.

Example:

```html
<picture>
  <source media="(max-width: 600px)" srcset="small.jpg">
  <img src="large.jpg" alt="Example image">
</picture>
```

Difference:

* `<img>` displays a single image.
* `<picture>` provides multiple image options.

---

## 31. What is the `srcset` attribute in images?

The `srcset` attribute specifies multiple image sources for different resolutions or screen sizes.

Example:

```html
<img src="image.jpg"
     srcset="image-small.jpg 480w, image-large.jpg 800w"
     alt="Responsive image">
```

It helps:

* Improve performance.
* Load appropriate image size based on device.

---

## 32. What is the difference between `<audio>` and `<video>` elements?

* `<audio>` is used to embed sound files.
* `<video>` is used to embed video content.

Example:

```html
<audio controls src="audio.mp3"></audio>

<video controls width="400">
  <source src="video.mp4" type="video/mp4">
</video>
```

---

## 33. How do you embed iframes and what are the security considerations?

An `<iframe>` embeds another webpage inside the current page.

Example:

```html
<iframe src="https://example.com"></iframe>
```

Security considerations:

* Use `sandbox` attribute to restrict actions.
* Avoid embedding untrusted sources.
* Use `allow` attribute carefully.
* Prevent clickjacking.

Example with sandbox:

```html
<iframe src="https://example.com" sandbox></iframe>
```

---

## 34. What is Shadow DOM and how does it relate to web components?

Shadow DOM is a web standard that allows encapsulation of HTML, CSS, and JavaScript.

It:

* Isolates styles and markup.
* Prevents style conflicts.
* Is used in Web Components.

It allows developers to create reusable and self-contained components.

---

## 35. What is the purpose of `contenteditable` attribute?

The `contenteditable` attribute makes an HTML element editable by the user.

Example:

```html
<div contenteditable="true">
  You can edit this text.
</div>
```

It is commonly used for:

* Rich text editors.
* Inline editing features.

---




