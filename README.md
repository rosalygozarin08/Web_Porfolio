# Rosaly Gozarin | Computer Science Student Portfolio

A personal portfolio website for Rosaly Gozarin, a Computer Science student at Sorsogon State University (Bulan Campus). It is a static website built with HTML, CSS and JavaScript, with a Firebase-powered contact form.

## Sections

| Page | Purpose |
|------|---------|
| `index.html` | Home |
| `about.html` | About me |
| `resume.html` | Resume |
| `portfolio.html` | Certificates |
| `activities.html` | Activities: classwork from Operating Systems class |
| `contact.html` | Contact form |

Every page contains all sections, so the site works as one scrolling page. The menu highlights the section you are viewing.

## Activities

The Activities section has five folders, shown as tabs:

| Folder | What it holds |
|--------|---------------|
| Activity | Progress assessments (Modules 1 to 7) |
| Documentation | 22 photos from lab sessions, opened in a lightbox |
| Assignment | Take-home assignments |
| Lab Activity | Group 5 lab reports (BIOS, Rufus, VirtualBox) |
| Modules | Course modules (Modules 1 to 7) |

Each card opens the file in a new tab and has a download button. The Assignment and Lab Activity cards also tell the story of the work: Challenge, Approach and Outcome.

### Adding a new file

1. Put the file in the matching folder under `assets/` (for example `assets/Modules/`).
2. Make a thumbnail of its first page and save it in `assets/img/activities/`.
3. In `activities.html`, copy an existing card in that folder's tab and change its title, description, page count, file path and thumbnail. Do the same in the other pages (`index.html`, `about.html`, `resume.html`, `portfolio.html`, `contact.html`), since each one holds a copy of the section.

For photos, add the full-size image to `assets/Documentation/` and a small version to `assets/img/activities/`, then copy an existing `act-photo` link.

## Project structure

```
My_Porfolio/
├── index.html, about.html, resume.html,
│   portfolio.html, activities.html, contact.html
├── assets/
│   ├── css/main.css          styles (Activities styles are at the end)
│   ├── js/main.js            site scripts
│   ├── img/                  images (img/activities/ = thumbnails)
│   ├── Activity/             progress assessments
│   ├── Documentation/        lab photos
│   ├── Assignment/           assignments
│   ├── Lab Activity/         lab reports
│   ├── Modules/              course modules
│   └── vendor/               Bootstrap, AOS, GLightbox, Swiper and others
├── functions/                Firebase Cloud Function for the contact form
├── firebase.json
├── firestore.rules
└── SETUP.txt                 contact form setup steps
```

## Running locally

No build step is needed. From the project folder, run:

```
python -m http.server 8000
```

Then open `http://localhost:8000`. VS Code Live Server also works. Open the site through a local server rather than double-clicking the HTML files, so that the files and the contact form load correctly.

## Contact form

The contact form saves messages to Firebase and sends an email notification. It needs a one-time Firebase setup. The steps are in `SETUP.txt`. Before a public launch, add abuse protection (such as Firebase App Check) as described there.

## Built with

- HTML5, CSS3, JavaScript
- [Bootstrap](https://getbootstrap.com/) and Bootstrap Icons
- [AOS](https://michalsnik.github.io/aos/) (scroll animations)
- [GLightbox](https://biati-digital.com/glightbox/) (photo lightbox)
- Firebase (Firestore and Cloud Functions)
- Based on the FolioOne template

## Contact

- Email: rosaly.gozarin@sorsu.edu.ph
- Facebook: https://www.facebook.com/profile.php?id=61555549324220
- Instagram: https://www.instagram.com/datgirl.aly/
