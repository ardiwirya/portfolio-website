# Portfolio experience and event photos

Visitors can read Ardi's engineering experience, see photos from two events in About, and open a current preview of the portfolio in Projects.

- Experience opens first. The summary shows three years of software engineering experience. The timeline identifies independent client work, the Bakrie Autoparts apprenticeship, and the Dicoding study program separately.
- The Organizations tab pairs a campus talkshow photo with a Pijak launch photo. Each has an event caption and descriptive alternative text. The photos appear side by side when space allows and stack on small screens.
- The project card and its dialog share one landscape screenshot of the current homepage. Remove the duplicate preview in the root `github` directory. Keep the checks in `.github/workflows`.
- Use the existing typed content, About tabs and image components. The gallery uses local images and requires no new service or credentials.
- Verify image loading, keyboard navigation, responsive layout and the card-to-dialog flow. Run lint, type checking, a production build and the browser suite before pushing to `main`. Check the deployed site after the push.
