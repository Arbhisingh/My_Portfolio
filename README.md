# Abhi_Tech Portfolio Website

This is a personal portfolio website for Abhi_Tech, showcasing skills, projects, and services. It's designed to be beautiful, responsive, and animated.

## Features

*   **Responsive Design:** Adapts to various screen sizes (desktops, tablets, mobiles).
*   **Animated Sections:** Smooth animations using AOS (Animate On Scroll) library.
*   **Typed.js Effect:** Dynamic typing effect in the hero section.
*   **Navigation:** Sticky header with active link highlighting on scroll.
*   **Sections:**
    *   Home
    *   About Me
    *   Services
    *   Skills (with progress bars)
    *   Projects (with filtering)
    *   Contact (with a functional form - frontend only)
*   **Back to Top Button:** Easy navigation to the top of the page.

## Pages

1.  **Home:** Introduction and hero section.
2.  **About Us:** Information about Abhi_Tech.
3.  **Services:** List of services offered.
4.  **Skills:** Technical and professional skills with visual progress.
5.  **Projects:** Showcase of completed projects with category filters.
6.  **Contact:** Contact form and information.

## Technologies Used

*   HTML5
*   CSS3 (with Flexbox and Grid)
*   JavaScript (jQuery)
*   [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/)
*   [Typed.js](https://github.com/mattboldt/typed.js/)
*   [Font Awesome](https://fontawesome.com/) (for icons)
*   [Google Fonts](https://fonts.google.com/) (Poppins)

## Setup and Usage

1.  Clone the repository (or download the files).
2.  Open the `index.html` file in your web browser.

## File Structure

```
Portfolio/
├── css/
│   └── style.css         # Main stylesheet
├── js/
│   └── script.js         # JavaScript for interactivity and animations
├── images/               # Placeholder for images (hero.png, about.jpg, project1.jpg, etc.)
│   └── hero-bg.jpg       # Background for hero section (example)
│   └── hero.png          # Profile image for hero section (example)
│   └── about.jpg         # Image for about section (example)
│   └── project1.jpg      # Example project image
│   └── ... (other project images)
├── index.html            # Main HTML file
└── README.md             # Project information
```

## Customization

*   **Content:** Update the text content in `index.html` for each section (About, Services, Skills, Projects, Contact details).
*   **Images:** Replace placeholder images in the `images/` folder with your own. Ensure paths in `index.html` and `css/style.css` (for background images) are updated accordingly.
    *   Hero background: `images/hero-bg.jpg` (referenced in `style.css`)
    *   Hero profile image: `images/hero.png`
    *   About image: `images/about.jpg`
    *   Project images: `images/project1.jpg`, `images/project2.jpg`, etc.
*   **Styling:** Modify `css/style.css` to change colors, fonts, layout, etc.
*   **Animations:** Adjust AOS settings in `js/script.js` or directly in HTML elements using `data-aos-*` attributes.
*   **Typed Text:** Change the strings for the typed effect in `js/script.js`.
*   **Contact Form:** The current contact form is frontend only. For a fully functional form, you'll need to implement backend logic (e.g., using PHP, Node.js with Express, or a third-party service like Formspree).
*   **Social Media Links:** Update the `href` attributes for social media icons in the Home and Footer sections of `index.html`.
*   **CV Download:** Replace `"#"` in the "Download CV" button's `href` with the actual path to your CV file.

## Placeholder Images

This project structure includes an `images/` directory. You will need to add your own images for:

*   `hero-bg.jpg` (Hero section background)
*   `hero.png` (Your profile picture for the hero section)
*   `about.jpg` (An image for the About Me section)
*   `project1.jpg`, `project2.jpg`, ... `project6.jpg` (Images for your projects)

Make sure the image names and paths match those used in the `index.html` and `css/style.css` files, or update the paths accordingly.

## To Do / Future Enhancements

*   Implement backend for the contact form.
*   Add more complex animations or micro-interactions.
*   Optimize images for faster loading.
*   Add a blog section.

Feel free to contribute or suggest improvements!