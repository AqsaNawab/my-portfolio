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
    id: "shopverse",
    title: "Shopverse",
    summary: "A secure online store with JWT login, hashed passwords, a saved cart and a test payment checkout that updates stock.",
    overview: "A full stack mini store. Shoppers register and log in, fill a cart that is saved in the database, and pay through a test checkout. After a successful payment the order is recorded, the cart is cleared and stock levels drop automatically.",
    features: [
      "Registration and login with JWT and bcrypt-hashed passwords",
      "Cart saved in MySQL, so it survives logout",
      "Test payment checkout, Stripe test mode supported",
      "Stock reduced inside a database transaction after payment",
      "Security headers, rate limiting and parameterised queries"
    ],
    stack: ["Node.js", "Express", "MySQL", "JWT", "Stripe"],
    status: "done",
    github: "https://github.com/AqsaNawab/shopverse",
    demo: "",
    screenshot: "shopverse.png",
    learned: "How authentication works end to end, why passwords are hashed, and how to change stock safely after a payment."
  }
];