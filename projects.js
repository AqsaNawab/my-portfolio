// to add a project, copy one block below and edit it
window.PROJECTS = [
  {
    id: "task-dashboard",
    title: "Task dashboard",
    summary: "A full stack CRUD app: create, read, update and delete tasks through an async frontend talking to a REST API.",
    overview: "A task manager with a JavaScript frontend that talks to a Node.js and Express API. Every change is saved to a database, so tasks are still there after a refresh.",
    features: [
      "Create, read, update and delete tasks",
      "Asynchronous frontend using fetch with async/await",
      "REST API built with Node.js and Express",
      "Tasks saved in a local database"
    ],
    stack: ["JavaScript", "Node.js", "Express", "SQLite"],
    status: "wip",
    github: "",
    demo: "",
    screenshot: "",
    learned: "How a frontend and a backend talk to each other over HTTP, and how to keep the interface in sync with the database."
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
    github: "https://github.com/AqsaNawab/ecommerce-engine",
    demo: "",
    screenshot: "",
    learned: "How authentication works end to end, why passwords must be hashed, and how payment flows hand control back to the server."
  }
];