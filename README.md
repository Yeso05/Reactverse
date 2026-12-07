# ReactVerse — Learn React by Building

ReactVerse is a beginner-friendly React website that brings together small
learning examples, a counter, a Mini CRM, and a user CRUD page.
The home page uses a simple forest-green hero with quiet neutral content
sections, while shared styles keep the learning and management pages readable.

## Pages

| Page | Route | What you can do |
| --- | --- | --- |
| Home | `/` | Explore learning categories, trending topics, and app pages. |
| Counter | `/counter` | Increment, decrement, and reset a number. |
| React Topics | `/topics` | Try the React examples and read short explanations. |
| Mini CRM | `/crm` | Add, search, edit, delete, and view customer records. |
| Customer Details | `/crm/:id` | View one saved customer. |
| Users | `/users` | Load, search, add, edit, and delete sample users. |
| User Details | `/users/:id` | View a sample user's contact information. |

The navigation stays at the top of every page. On a small screen, use the Menu
button to open the navigation links.
Home category and trending links jump to matching React Topics examples.
Search remains on the CRM and Users pages, where it filters their existing
records.

## React concepts covered

- Components and props
- `useState` and click events
- `onChange` form handling
- `map()` and `filter()`
- Conditional rendering
- `useRef`
- `useEffect`
- Importing and exporting components
- Axios requests
- Create, Read, Update, and Delete (CRUD)
- React Router links and URL parameters

The React Topics page contains short definitions, reasons to use each concept,
working examples, and expected results.

## Mini CRM

The CRM demonstrates a small customer list with a form. Each customer has an ID,
name, email, phone number, company, and Active or Inactive status. You can
search by name or email, add a customer, edit the existing form values, delete
after confirmation, or open a details page.

Customer records are stored in the browser's `localStorage`, so they remain
after a refresh on the same browser. Clearing browser storage removes them.

## User API

The Users page uses Axios with
[JSONPlaceholder](https://jsonplaceholder.typicode.com/users). It loads sample
users and demonstrates add, edit, delete, search, and details navigation.
JSONPlaceholder is a practice API: it returns successful responses for write
requests but does not permanently save those changes. ReactVerse stores the
user list in this browser's `localStorage`, so changes remain after a refresh.
Clearing browser storage removes the saved list.

## Technologies

- React and JavaScript
- Vite
- React Router
- Axios
- Plain CSS
- JSONPlaceholder demo API
- Browser `localStorage` for Mini CRM records
- Browser `localStorage` for the Users page

No API key or secret is required.

## Project structure

```text
src/
  components/
    Footer.jsx
    Navbar.jsx
  data/
    customers.js
  pages/
    CounterPage.jsx
    CrmPage.jsx
    CustomerDetailsPage.jsx
    HomePage.jsx
    NotFoundPage.jsx
    TopicsPage.jsx
    UserDetailsPage.jsx
  App.jsx
  App.css
  ConditionalOperator.jsx
  Greeting.js
  Map1.jsx
  OnChange.jsx
  PostPerson.jsx
  Props.jsx
  UserCrud.jsx
  UseRef.jsx
  index.css
  main.jsx
  message.js
```

## Run locally

Install Node.js, then open a terminal in the `rproject` folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Stop the
development server with `Ctrl+C`.

## Build and lint

```bash
npm run build
npm run lint
npm test
```

The tests use Node's built-in test runner, so no additional test packages are
needed.

## Push to GitHub

Create an empty repository on GitHub, then run these commands from the project
folder. Replace the URL with your own repository URL. The remote command is
needed only once.

```bash
git init
git add .
git commit -m "Create ReactVerse learning website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

For later updates, use:

```bash
git add .
git commit -m "Describe your update"
git push
```

## Deploy with Vercel

1. Push the project to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. If asked, set the project root to `rproject`.
5. Use the Vite settings: build command `npm run build`, output directory
   `dist`, and install command `npm install`.
6. Select **Deploy** and wait for Vercel to finish the build.
7. Open the Vercel URL and test the navbar, pages, CRM, and user API.

The included `vercel.json` sends nested page routes back to the React app, so
refreshing a route such as `/crm/1` can load the SPA correctly.

## Test after deployment

- Open `/`, `/counter`, `/topics`, `/crm`, and `/users`.
- Refresh `/crm/1` and `/users/1` to check route handling.
- Add a CRM customer, refresh, then confirm it is still listed.
- Try editing, searching, and deleting a customer.
- Try the user API features while online. Remember that JSONPlaceholder writes
  are temporary.
