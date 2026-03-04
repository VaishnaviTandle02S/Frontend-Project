# Html Notes

## 1. What is the purpose of DOCTYPE and why is it important?

The `<!DOCTYPE>` declaration tells the web browser which version of HTML the document is using. It helps the browser render the page correctly according to the specified HTML standard.

In modern HTML (HTML5), the declaration is:

```html
<!DOCTYPE html>
```

It is important because:

* It ensures the browser uses **standards mode** instead of quirks mode.
* It helps maintain **consistent rendering** across different browsers.
* It defines the document as an HTML5 document.

---

## 2. Explain semantic HTML and give 5 examples of semantic tags

Semantic HTML uses elements that clearly describe their meaning and purpose in the web page structure. These elements make the code more readable, improve accessibility, and help search engines understand the content better.

Five examples of semantic tags:

1. `<header>` – Defines introductory content or navigation links.
2. `<nav>` – Represents navigation links.
3. `<section>` – Defines a section in a document.
4. `<article>` – Represents independent, self-contained content.
5. `<footer>` – Defines footer information for a document or section.

---

## 3. What is the difference between block and inline elements in HTML?

**Block Elements:**

* Start on a new line.
* Take up the full width available.
* Can contain other block and inline elements.

Examples: `<div>`, `<p>`, `<h1>`

**Inline Elements:**

* Do not start on a new line.
* Only take up as much width as necessary.
* Usually contain text or other inline elements.

Examples: `<span>`, `<a>`, `<strong>`

---

## 4. How do you make forms accessible and user-friendly?

To make forms accessible and user-friendly:

* Use `<label>` elements associated with form controls.
* Provide clear and descriptive placeholder text.
* Use appropriate input types (e.g., `email`, `number`, `date`).
* Include proper validation and helpful error messages.
* Ensure keyboard accessibility.
* Use fieldsets and legends to group related fields.
* Maintain sufficient color contrast for readability.

These practices improve usability for all users, including those using assistive technologies.

---

## 5. What are data attributes and when would you use them?

Data attributes are custom attributes in HTML that store extra information in elements. They start with `data-`.

Example:

```html
<div data-user-id="12345"></div>
```

They are used when:

* You need to store custom data in HTML elements.
* You want to access that data using JavaScript.
* You want to attach additional information without affecting the layout or structure.

They help keep HTML valid while allowing custom data storage.

