## Technical Documentation - Portfolio Web

### Overview

This portfolio is **responsive**, adapting to any **screen size** for a better viewing experience. It features several clean, dynamic interactions:

- Functional buttons linking to the **project repository** and **extra details**;
- Interactive icons leading to my social media profiles;
- Direct **contact/messaging** integrated with `EmailJS`.

Each project features a preview of the main visual interface and the primary technologies used

---

Icons of stacks: [https://icon-sets](https://icon-sets.iconify.design/?query=mongodb "Click to Access WebSite")</br>
Icons of links and buttons: [https://fontawesome.com](https://fontawesome.com/ "Click to Access WebSite")

`@fortawesome/free-solid-svg-icons` and `@fortawesome/free-brands-svg-icons`

```powershell
npm install emailjs
```

```ts
emailjs.send(
  serviceID, 
  templateID, 
  params
)
```

```powershell
https://api.emailjs.com/api/v1.0/email/send
```

```ts
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
})
```

**Extension**: PDF Viewer

Error `npm run dev` case, delete file `package-lock.json`, `node_modules` and cache. Install `node_modules` again.

```powershell
del package-lock.json
```

```powershell
del node_modules
```

```powershell
npm cache clean
```

```powershell
npm install
```

```powershell
npm run build
```

---

```ts
await emailjs.send(
  "service_x12abcde", // Service
  "template_xxx123", // Template
    {
      name: name,
      email: email,
      message: message,
    },
      "abc123defXXX" // Public key
);
```
