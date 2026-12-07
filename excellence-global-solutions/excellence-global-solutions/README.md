# Excellence Global Solutions Group website

Static site (HTML, CSS, JavaScript). No build step or installs needed.

## Run in Visual Studio Code
1. Unzip the folder, then in VS Code choose File > Open Folder and select `excellence-global-solutions`.
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**. The site opens at http://127.0.0.1:5500 and reloads when you save.

To test on your phone, connect it to the same Wi-Fi and open `http://<your-computer-IP>:5500`.

Alternative without an extension: open the VS Code terminal and run `python -m http.server 8000`, then visit http://localhost:8000.

## Structure
- `index.html` : Home (hero slider, what we do, work preview)
- `about.html` : Company at a glance, executive profile, vision, mission & commitment
- `services.html` : Services, capability matrix, service delivery model
- `mining.html` : Mining value proposition, quality, safety & compliance
- `work-with-us.html` : Partnership model, supplier readiness, FAQ
- `gallery.html` : Photo gallery
- `careers.html` : Careers page and job application form
- `contact.html` : Quote form and contact details
- `css/style.css` : styles (white / red / black theme)
- `js/main.js` : hero slider, mobile menu, current-page highlight, quote form, careers form
- `images/logo.jpg` : company logo (replace to change it)
- `images/director.jpg` : director photo (About page)

The header and footer are repeated in every page, so a change to the menu or footer must be made in all eight files.

## Photos
Photos are free images from Unsplash (unsplash.com), loaded directly from Unsplash's servers, so they need an internet connection.
To use your own project photos, save them in `images/` and change the `src="https://images.unsplash.com/..."` value to `images/your-photo.jpg`.
