// Fix This, UBC — beginner notes:
// Data is saved in this browser with localStorage.
// User text is shown with textContent so it cannot run as HTML.

const STORAGE_KEY = "fixThisUbcData";
const CATEGORIES = [
  "Accessibility",
  "Facilities",
  "Food",
  "Housing",
  "Safety",
  "Other",
];
const STATUSES = ["Submitted", "Being explored", "Prototype built"];

const form = document.getElementById("problem-form");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const formMessage = document.getElementById("form-message");
const searchInput = document.getElementById("search");
const filterCategory = document.getElementById("filter-category");
const sortSelect = document.getElementById("sort");
const problemList = document.getElementById("problem-list");
const resultsNote = document.getElementById("results-note");

// Sample problems are clearly labelled as examples in the page.
const SAMPLE_PROBLEMS = [
  {
    id: "example-ramp",
    title: "Wheelchair ramp is blocked near the Nest",
    description:
      "A delivery cart often sits on the ramp, so wheelchair users have to take a longer path.",
    category: "Accessibility",
    status: "Being explored",
    votes: 12,
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
    isExample: true,
  },
  {
    id: "example-water",
    title: "Water fountain on the third floor is broken",
    description:
      "The fountain by the study rooms has been out of order for more than a week.",
    category: "Facilities",
    status: "Submitted",
    votes: 7,
    createdAt: Date.now() - 1000 * 60 * 60 * 18,
    isExample: true,
  },
  {
    id: "example-food",
    title: "Late-night food options close too early",
    description:
      "Students leaving evening labs have very few places to buy a meal on campus.",
    category: "Food",
    status: "Prototype built",
    votes: 19,
    createdAt: Date.now() - 1000 * 60 * 60 * 40,
    isExample: true,
  },
  {
    id: "example-housing",
    title: "Laundry machines in residence stay out of order",
    description:
      "Several washers have signs on them, but they are not repaired quickly.",
    category: "Housing",
    status: "Being explored",
    votes: 9,
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
    isExample: true,
  },
];

let problems = [];
// One vote per problem in this browser. The list stores problem ids.
let votedIds = [];

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);

  // First visit: start with the labelled sample problems.
  if (!raw) {
    problems = SAMPLE_PROBLEMS.map(copyProblem);
    votedIds = [];
    saveData();
    return;
  }

  try {
    const saved = JSON.parse(raw);
    problems = Array.isArray(saved.problems)
      ? saved.problems.filter(isValidProblem)
      : [];
    votedIds = Array.isArray(saved.votedIds)
      ? saved.votedIds.filter((id) => typeof id === "string")
      : [];
  } catch (error) {
    // If saved data is damaged, fall back to the examples.
    problems = SAMPLE_PROBLEMS.map(copyProblem);
    votedIds = [];
    saveData();
  }
}

function saveData() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      problems: problems,
      votedIds: votedIds,
    })
  );
}

function copyProblem(problem) {
  return {
    id: problem.id,
    title: problem.title,
    description: problem.description,
    category: problem.category,
    status: problem.status,
    votes: problem.votes,
    createdAt: problem.createdAt,
    isExample: Boolean(problem.isExample),
  };
}

function isValidProblem(problem) {
  return (
    problem &&
    typeof problem.id === "string" &&
    typeof problem.title === "string" &&
    typeof problem.description === "string" &&
    CATEGORIES.includes(problem.category) &&
    STATUSES.includes(problem.status) &&
    typeof problem.votes === "number" &&
    typeof problem.createdAt === "number"
  );
}

function showFormMessage(text, kind) {
  formMessage.textContent = text;
  formMessage.className = "form-message" + (kind ? " " + kind : "");
}

function makeId() {
  return "problem-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
}

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString();
}

function statusClass(status) {
  if (status === "Being explored") {
    return "status-explored";
  }
  if (status === "Prototype built") {
    return "status-prototype";
  }
  return "status-submitted";
}

function getVisibleProblems() {
  const query = searchInput.value.trim().toLowerCase();
  const category = filterCategory.value;
  const sortBy = sortSelect.value;

  const visible = problems.filter((problem) => {
    const matchesCategory = !category || problem.category === category;
    const haystack = (
      problem.title +
      " " +
      problem.description +
      " " +
      problem.category
    ).toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesCategory && matchesSearch;
  });

  visible.sort((a, b) => {
    if (sortBy === "votes") {
      if (b.votes !== a.votes) {
        return b.votes - a.votes;
      }
    }
    return b.createdAt - a.createdAt;
  });

  return visible;
}

function createBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = className;
  badge.textContent = text;
  return badge;
}

function renderProblems() {
  const visible = getVisibleProblems();
  problemList.replaceChildren();

  if (visible.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No problems match your search or filter.";
    problemList.appendChild(empty);
    resultsNote.textContent = "0 problems shown.";
    return;
  }

  resultsNote.textContent =
    visible.length === 1
      ? "1 problem shown."
      : visible.length + " problems shown.";

  visible.forEach((problem) => {
    const item = document.createElement("li");
    item.className = "problem-card" + (problem.isExample ? " is-example" : "");
    item.dataset.id = problem.id;

    const top = document.createElement("div");
    top.className = "card-top";

    const labels = document.createElement("div");
    labels.className = "card-meta";

    // Keep the example label visible even after votes or filters.
    if (problem.isExample) {
      labels.appendChild(createBadge("Example", "badge badge-example"));
    }
    labels.appendChild(createBadge(problem.category, "badge badge-category"));
    labels.appendChild(
      createBadge(problem.status, "status " + statusClass(problem.status))
    );
    top.appendChild(labels);

    const title = document.createElement("h3");
    title.className = "problem-title";
    // textContent shows tags as plain text instead of HTML.
    title.textContent = problem.title;

    const description = document.createElement("p");
    description.className = "problem-description";
    description.textContent = problem.description;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = "Posted " + formatDate(problem.createdAt);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const voteCount = document.createElement("span");
    voteCount.className = "vote-count";
    voteCount.textContent =
      problem.votes === 1 ? "1 vote" : problem.votes + " votes";

    const voted = votedIds.includes(problem.id);
    const voteButton = document.createElement("button");
    voteButton.type = "button";
    voteButton.className = "btn btn-vote" + (voted ? " is-voted" : "");
    voteButton.textContent = voted ? "Remove upvote" : "Upvote";
    voteButton.setAttribute(
      "aria-pressed",
      voted ? "true" : "false"
    );
    voteButton.addEventListener("click", () => toggleVote(problem.id));

    actions.appendChild(voteCount);
    actions.appendChild(voteButton);

    item.appendChild(top);
    item.appendChild(title);
    item.appendChild(description);
    item.appendChild(meta);
    item.appendChild(actions);
    problemList.appendChild(item);
  });
}

function toggleVote(problemId) {
  const problem = problems.find((item) => item.id === problemId);
  if (!problem) {
    return;
  }

  const alreadyVoted = votedIds.includes(problemId);

  if (alreadyVoted) {
    // Remove this browser's one vote.
    votedIds = votedIds.filter((id) => id !== problemId);
    problem.votes = Math.max(0, problem.votes - 1);
  } else {
    // A second click cannot stack another vote while this id is stored.
    votedIds.push(problemId);
    problem.votes += 1;
  }

  saveData();
  renderProblems();
}

function handleSubmit(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const category = categoryInput.value.trim();

  // Do not save a blank title, description, or category.
  if (!title || !description || !category) {
    showFormMessage(
      "Please fill in the title, description, and category before submitting.",
      "error"
    );
    return;
  }

  if (!CATEGORIES.includes(category)) {
    showFormMessage("Please choose a category from the list.", "error");
    return;
  }

  problems.unshift({
    id: makeId(),
    title: title,
    description: description,
    category: category,
    status: "Submitted",
    votes: 0,
    createdAt: Date.now(),
    isExample: false,
  });

  saveData();
  form.reset();
  showFormMessage("Problem submitted. It is saved in this browser.", "success");
  renderProblems();
}

form.addEventListener("submit", handleSubmit);
searchInput.addEventListener("input", renderProblems);
filterCategory.addEventListener("change", renderProblems);
sortSelect.addEventListener("change", renderProblems);

loadData();
renderProblems();
