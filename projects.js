window.PROJECTS = [
  {
    id: "planify",
    title: "Planify",
    summary: "A full stack task dashboard: create, read, update and delete tasks through an async frontend, a REST API and a MySQL database.",
    overview: "A task manager with a JavaScript frontend that talks to a Node.js and Express API. Every change is saved in a MySQL database, so tasks are still there after a refresh. Tasks sit on a board with To do, In progress and Done columns, and cards can be dragged between them.",
    features: [
      "Create, read, update and delete tasks",
      "Drag and drop between To do, In progress and Done",
      "Asynchronous frontend using fetch with async/await",
      "REST API built with Node.js and Express",
      "Input validation, rate limiting and secure headers",
      "Search, priority filter, due dates and an overdue marker"
    ],
    stack: ["JavaScript", "Node.js", "Express", "MySQL"],
    status: "done",
    github: "https://github.com/AqsaNawab/planify",
    demo: "",
    screenshot: "dashboard.png",
    learned: "How a frontend, an API and a database work together, and why input has to be validated on the server."
  },
  {
    id: "ecommerce-engine",
    title: "E-commerce engine",
    summary: "An online store with JWT login, hashed passwords, a persistent cart and a Stripe sandbox checkout that updates inventory.",
    overview: "A mini online store with secure user accounts. Shoppers register, log in, fill a cart that persists, and pay through a Stripe test checkout. After a successful payment the stock levels update automatically.",
    features: [
      "Registration and login with JSON Web Tokens (JWT)",
      "Passwords stored as hashes, never as plain text",
      "Shopping cart that persists between visits",
      "Stripe sandbox checkout",
      "Inventory updates after each successful payment"
    ],
    stack: ["Node.js", "JWT", "Stripe", "SQLite"],
    status: "wip",
    github: "",
    demo: "",
    screenshot: "",
    learned: "How authentication works end to end, why passwords must be hashed, and how payment flows hand control back to the server."
  }
];