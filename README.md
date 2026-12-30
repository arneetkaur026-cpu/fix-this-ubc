# Fix This, UBC

Fix This, UBC is a simple webpage where students can share campus problems and upvote the ones they care about.

This is a student prototype. It is not an official UBC website.

## Features

- Submit a campus problem with a title, description, and category
- Upvote a problem, or remove your upvote
- Each browser can vote only once on each problem
- Search by words in the title, description, or category
- Filter the list by category
- Sort by newest problems or by most votes
- See a status label on each problem: Submitted, Being explored, or Prototype built
- New problems always start as Submitted
- A few sample problems are included and labelled as examples
- Your problems and votes are saved in this browser with localStorage
- Empty title, description, or category fields are not saved, and a clear message is shown
- User text is shown as plain text, so typed tags are not treated as HTML
- The layout works on phones
- A note on the page says this is unofficial and that data stays in this browser

Categories you can choose:

- Accessibility
- Facilities
- Food
- Housing
- Safety
- Other

## How to run it

You only need a web browser. No install is required.

1. Open this project folder.
2. Open `index.html` in your browser.

If you prefer a local server, you can run this command in the project folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

The page uses three files that sit together in the same folder:

- `index.html` — the page structure
- `styles.css` — the navy design
- `script.js` — the form, votes, search, and saving

## Limitations

- Data stays in this browser only. It is not shared with other people or other devices.
- Clearing browser data, or using a private window, can erase the saved problems.
- There is no login, and there is no real university review process.
- Status labels on new problems stay at Submitted. This prototype does not let you change a status.
- Sample problems are examples for learning. They are not live campus reports.
- The page does not send email or notify UBC staff.

## Next steps

- Let a trusted helper change a problem’s status after it is reviewed
- Add a way to mark a problem as fixed
- Share the same list across devices with a real server
- Add photos of a problem, stored safely
- Test the page with more students and improve the wording
