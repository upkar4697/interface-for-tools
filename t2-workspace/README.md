# T2 Workspace

A responsive internal tools portal starter.

## Files
- `index.html` — page structure
- `style.css` — layout and visual styling
- `script.js` — tool directory, photo lightbox and mobile navigation
- `assets/upkar-photo.jpg` — add your actual photograph here

## Add your photograph
Create the `assets` folder if it does not exist and place your photo there with this exact name:
`upkar-photo.jpg`

## Connect your deployed tools
Open `script.js` and edit the `tools` array. Replace each `url: "#"` with the real internal URL, for example:
`url: "/mailmarket/"`

The sample tool names and descriptions are placeholders and can be changed in the same array.

## Internal deployment
This page is a static site. It can be served from the root of the internal web server. Your independently running applications can remain in separate repositories and be routed through the same internal server using paths or subdomains configured by your IT/CTO team.

Example:
- Portal: `https://tools.internal.example/`
- MailMarket: `https://tools.internal.example/mailmarket/`
- Image Workspace: `https://tools.internal.example/image-workspace/`

These are illustrative paths, not real company addresses. The applications may need base-path configuration for assets and routes to work under a subpath.

## Security
Restrict access at the company network / reverse proxy / identity layer. Do not rely on hiding links in this page as access control. Protect each application independently and use HTTPS where available.
