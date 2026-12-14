# Sayali Kshirsagar — Developer Portfolio

A React + Vite single-page portfolio with a premium dark tech aesthetic, animated sections, project detail modals, and optional GitHub public repository loading.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Create a production build:

```bash
npm run build
npm run preview
```

## Customize your content

Most content is centralized in **`src/data/portfolio.js`**.

- `personal`: name, intro, email, GitHub username, LinkedIn, resume path, and photo.
- `roles`: rotating role labels in the hero.
- `skillGroups`: categories and technology badges.
- `projects`: title, category, description, stack, thumbnail, details, screenshots, GIF/video fields, and links.
- `experience`, `education`, `achievements`: the corresponding sections.

### Add your profile photo

Put your image in `public/images/` and set:

```js
photo: "/images/profile.jpg"
```

Leave `photo` empty to show the initials placeholder.

### Replace demo projects

Edit the objects in `projects` in `src/data/portfolio.js`.

- Replace `title`, `description`, `category`, and `stack`.
- Replace `image` with a local path such as `/projects/routes hare-cover.png` (remove the space in your actual filename).
- Replace `github` and `demo` with real URLs.
- Update `overview`, `problem`, `solution`, and `features`.

All current sample cards are explicitly demo placeholders. Do not leave the demo URLs in your final portfolio.

### Add screenshots, GIFs, and videos

Put media files under `public/projects/`, for example:

- `public/projects/project-cover.png`
- `public/projects/project-screen-1.png`
- `public/projects/project-demo.gif`
- `public/projects/project-walkthrough.mp4`

Then update the project data:

```js
image: "/projects/project-cover.png",
screenshots: ["/projects/project-screen-1.png"],
gif: "/projects/project-demo.gif",
video: "/projects/project-walkthrough.mp4"
```

The modal currently displays screenshot paths and a demo-media placeholder. To render your GIF/video directly, add an `<img src={project.gif}>` or `<video controls src={project.video}>` in `ProjectModal` in `src/App.jsx`.

### Connect GitHub

In `src/data/portfolio.js`, set both `githubUsername` and `github` to your real public profile. The GitHub section fetches up to six public repositories from GitHub's unauthenticated public API. API rate limits may apply. Repository star/fork counts are fetched live and are not hard-coded.

### Add your resume

Create `public/resume/` and place your PDF at:

`public/resume/Sayali_Kshirsagar_Resume.pdf`

The path is configured in `personal.resume`. Change it if you use a different filename.

### Update experience, education, and achievements

Edit the matching arrays in `src/data/portfolio.js`. Remove placeholder labels or replace placeholder entries with verified details.

### Contact form

The form uses a `mailto:` link to open the visitor's email application. Set `personal.email` to your real address. For a true in-site form submission, connect a service such as EmailJS or your own backend and update `Contact` in `src/App.jsx`.

## Notes

- The project cards, experience, education, and achievements initially contain demo or editable placeholder content.
- GitHub repository data is real only after you configure your username and the API request succeeds.
- Add your real URLs and media before publishing.
- No backend is required for the portfolio itself.
