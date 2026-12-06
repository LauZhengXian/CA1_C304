# RenoPunch – Renovation Handover Checklist

C304 Cloud App Development · CA1 Frontend Solution Proposal and Prototype

RenoPunch is a React web app that helps an interior designer track renovation work room by room, share progress with contractors, and walk through the finished work with the homeowner before handover.

---

## 1. Setup and run

You need [Node.js](https://nodejs.org) (version 20 or newer).

```bash
npm install     # install packages (first time only)
npm run dev     # start the app, then open the link shown (usually http://localhost:5173)
```

Other commands:

```bash
npm run build   # make a production build in the dist folder
npm run lint    # check the code with ESLint
```

Note: our components use `.js` files like our class work. Vite normally only reads JSX in `.jsx` files, so `vite.config.js` has a small plugin that lets it read JSX in `.js` files too.

---

## 2. Problem statement

During an HDB flat renovation, the interior designer sits between the homeowner and several contractors (carpentry, tiling, glazing, electrical and so on). Today, defects and progress are usually tracked through WhatsApp messages, photos and spreadsheets. This leads to:

- defects that are reported but forgotten or fixed twice
- contractors not knowing which items are theirs or what is still outstanding
- the designer having no single view of what is ready to show the homeowner
- confusion at handover about what has been confirmed and what still needs adjustment

**Domain:** Small business / organisation workflow support (renovation project coordination).

### Target users

| User | What they do |
| --- | --- |
| Interior designer (main user) | Logs defects and milestones, tracks progress, brings the homeowner on site to inspect |
| Contractors | Check the items for their trade and update their progress |
| Homeowner | Visits the site with the designer, confirms finished work or asks for adjustments |

### User needs

- See every outstanding item in one place, filtered by room and status
- Log a new defect or milestone quickly, with the room and responsible trade
- Let contractors update an item's progress (Open, Scheduled, On hold, Ready to check)
- Prepare a site-visit checklist of items ready for the homeowner to inspect
- Record whether the homeowner confirmed an item (Verified) or wants an adjustment (sent back to Open)

### Why a web app

Designers, contractors and homeowners all use different devices and are often on site. A web app works in any phone or laptop browser with nothing to install, and in CA2 it can share one live set of data through a backend.

---

## 3. Features

| Feature | Description |
| --- | --- |
| Rooms board | Shows all items as cards. Filter by room and status. Contractors update progress with a dropdown. Shows an empty state with a "Clear filters" button when nothing matches. |
| Log item | Form to add a defect or milestone (type, room, title, responsible trade, notes). Validates required fields and shows an error message. |
| Handover checklist | Lists items that are Ready to check for the site visit. "Verify" marks an item as confirmed; "Needs adjustment" sends it back to the contractor. Shows how many items are verified. |
| Status colours | Each status has its own colour on the card and badge so progress is easy to scan. |
| Feedback messages | A message confirms each action, e.g. "Added ... to the board." or "Item updated to Verified." |

### Item status flow

```
Open → Scheduled → (On hold) → Ready to check → Verified
                                      │
                                      └── Needs adjustment → back to Open
```

---

## 4. Pages and navigation

React Router is not used in CA1. The `App` component keeps a `page` state, and the `NavBar` buttons change it. Conditional rendering (`&&`) shows the selected page.

```
                 ┌──────────────┐
                 │   NavBar     │
                 └──────┬───────┘
        ┌───────────────┼────────────────┐
        ▼               ▼                ▼
  Rooms board  ◄──   Log item     Handover checklist
  (default)     after adding an item
```

- **Rooms board** – the default page.
- **Log item** – after a valid submit, the app returns to the Rooms board with a success message.
- **Handover checklist** – used on site with the homeowner.

---

## 5. Component tree

```
App                      (state: page, items, message)
├── Header
├── NavBar               (props: currentPage, onChangePage)
└── main
    ├── Board            (props: items, onUpdateStatus · state: room, status filters)
    │   └── ItemCard × n (props: item, children)
    ├── LogItem          (props: onAddItem · state: type, room, title, trade, notes, error)
    └── Checklist        (props: items, onUpdateStatus)
        └── ItemCard × n (props: item, children)
```

### Folder structure

```
src/
├── main.js              renders <App /> into #root
├── App.js               holds the shared state and switches pages
├── data.js              mock data (rooms, statuses, sampleItems)
├── style.css            all styles
├── components/          small reusable pieces
│   ├── Header.js
│   ├── NavBar.js
│   └── ItemCard.js
└── pages/               one file per page
    ├── Board.js
    ├── LogItem.js
    └── Checklist.js
```

### React concepts used

| Concept | Where |
| --- | --- |
| Components with clear jobs | Header, NavBar, ItemCard, Board, LogItem, Checklist |
| Props (data and functions) | `items`, `onUpdateStatus`, `onAddItem`, `onChangePage` |
| `props.children` | Board and Checklist place different controls inside `ItemCard` |
| State (`useState`) | page, items, message, filters, form inputs, error |
| Lifting state up | `items` lives in App because all three pages use it |
| Controlled form with validation | LogItem |
| List from an array of objects | `items.map(...)` with `key={item.id}` |
| Conditional rendering | page switching, empty states, error message, status-based controls |
| Updating arrays without mutating | spread `[newItem, ...prevItems]` and `map` |
| Derived values | `visibleItems`, `readyItems`, `verifiedCount` |

---

## 6. Mock data and planned backend entities

Mock data is in `src/data.js`. Each item looks like this:

```js
{
  id: 1,
  projectId: 'flat-001',
  type: 'Defect',            // 'Defect' or 'Milestone'
  room: 'Kitchen',
  title: 'Cabinet door catches on the hinge',
  trade: 'Carpentry',
  status: 'Ready to check',  // Open, Scheduled, On hold, Ready to check, Verified
  notes: 'Open the door beside the sink to check the clearance.'
}
```

### Planned entities for CA2

| Entity | Fields |
| --- | --- |
| Project | id, name, address, designerId, homeownerName, startDate, handoverDate |
| Item | id, projectId, type, room, title, trade, status, notes, createdAt, updatedAt |
| User | id, name, email, password (hashed), role (designer, contractor, homeowner), trade |

---

## 7. Planned API endpoints (CA2)

| Method | Path | Purpose | Data sent / returned |
| --- | --- | --- | --- |
| GET | /api/projects | List the designer's projects | Returns array of projects |
| POST | /api/projects | Create a project | Sends name, address, homeownerName, handoverDate |
| GET | /api/projects/:projectId/items | Get all items for a project (optional `?room=` and `?status=` filters) | Returns array of items |
| POST | /api/projects/:projectId/items | Log a new defect or milestone | Sends type, room, title, trade, notes; returns the new item |
| PUT | /api/items/:id | Edit an item's details | Sends changed fields; returns the updated item |
| PATCH | /api/items/:id/status | Update progress, verify, or send back for adjustment | Sends `{ status }`; returns the updated item |
| DELETE | /api/items/:id | Remove an item logged by mistake | Returns success message |
| POST | /api/auth/register | Create an account | Sends name, email, password, role |
| POST | /api/auth/login | Log in | Sends email, password; returns a token |

---

## 8. Teamwork and individual contributions

| Student | Student ID | Page / component / feature owned | Key files |
| --- | --- | --- | --- |
| _Name 1_ | _ID_ | _e.g. Rooms board with filters_ | `pages/Board.js`, `components/ItemCard.js` |
| _Name 2_ | _ID_ | _e.g. Log item form and validation_ | `pages/LogItem.js` |
| _Name 3_ | _ID_ | _e.g. Handover checklist, navigation and styling_ | `pages/Checklist.js`, `components/NavBar.js`, `style.css` |

### Individual contribution evidence

For each student:

- **Contribution summary:** _which page, component or feature you built_
- **Code explanation video (about 3 minutes):** _link_
- **Improvement after feedback or testing:** _what you changed and why_
- **Commit / file reference:** _commit link or file names_

---

## 9. GitHub

- Repository: _add link here_ (lecturer added as collaborator)
- Commit distribution: _add a screenshot of GitHub Insights → Contributors_

---

## 10. Screenshots

_Add screenshots of the Rooms board, Log item and Handover checklist pages._

---

## 11. AI use acknowledgement

_Describe any major AI help used for design, code or documentation, following RP's AI-use guidelines. For example: "We used Claude to simplify our component code to match our class style, restyle the CSS and draft this README. We reviewed and tested all changes and can explain the code."_
