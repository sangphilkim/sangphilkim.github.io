# sangphilkim.github.io

Personal résumé site of Sangphil Kim, served with GitHub Pages at <https://sangphilkim.github.io>.

> **Status:** being revived from its 2019–2020 version. Content updates are in progress; the site will be published once they are done.

## Structure

```
index.html        the whole site (single page)
css/resume.css    site styles — edit this file directly
js/resume.js      smooth scrolling, mobile menu, scrollspy
js/index.js       contact form (mailto) and notice popup
img/              profile photo, logos, project images
vendor/           third-party files the page actually loads
favicon.ico
robots.txt        lets search engines in, asks AI crawlers to stay out
```

There is no build step: edit the HTML, CSS and JS files directly.

## Preview locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000>. Opening `index.html` directly in a browser also works.

## Deploy

GitHub Pages from the `master` branch, root folder
(Settings → Pages → Build and deployment → Deploy from a branch). No custom domain.

## Third-party code

| Component | Version | License |
|---|---|---|
| [Start Bootstrap – Resume](https://github.com/StartBootstrap/startbootstrap-resume) (template) | 5.0.2 | MIT — see [LICENSE](LICENSE) |
| [Bootstrap](https://getbootstrap.com/) | 4.1.3 | MIT |
| [jQuery](https://jquery.com/) | 3.3.1 | MIT |
| [jQuery Easing](https://github.com/gdsmith/jquery.easing) | 1.4.1 | BSD |
| [Font Awesome Free](https://fontawesome.com/) | 5.3.1 | Icons CC BY 4.0, fonts SIL OFL 1.1, code MIT — see [vendor/fontawesome-free/LICENSE.txt](vendor/fontawesome-free/LICENSE.txt) |
| Google Fonts: Saira Extra Condensed, Muli | loaded from Google | SIL OFL 1.1 |

The [LICENSE](LICENSE) file is the template's original MIT license and covers the template code.
The résumé content and images are not covered by it.
