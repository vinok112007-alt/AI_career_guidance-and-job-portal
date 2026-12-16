(function () {
    const weekTopics = [
        "HTML Fundamentals", "CSS Fundamentals", "Responsive Web Design", "Advanced CSS",
        "JavaScript Basics", "JavaScript Control Flow", "JavaScript Functions", "Arrays and Objects",
        "DOM Manipulation", "Modern JavaScript ES6+", "Asynchronous JavaScript", "Fetch API",
        "Frontend Mini Project", "React Introduction", "React Components", "React Props and State",
        "React Events and Forms", "React Hooks", "React Router", "React API Integration",
        "React UI Project", "React Mini Project", "Node.js Fundamentals", "NPM and Modules",
        "Express.js", "REST API", "Express Middleware", "API Error Handling", "MVC Architecture",
        "Authentication Basics", "JWT Authentication", "Database Fundamentals", "MongoDB Basics",
        "MongoDB CRUD", "Mongoose", "Backend and Database", "Frontend and Backend",
        "Full Stack CRUD", "Authentication Project", "Admin Dashboard", "Role Based Access Control",
        "File Upload and Storage", "Full Stack Project", "Project Testing", "GitHub Project Management",
        "Full Stack Final Project", "Git and GitHub Revision", "JavaScript Coding Practice", "SQL Practice",
        "Full Stack Interview Questions", "Resume and Portfolio", "Full Stack Mock Interview"
    ];

    const weekModules = [
        "markup", "styling", "styling", "styling", "javascript", "javascript", "javascript", "javascript",
        "browser", "javascript", "javascript", "api", "engineering", "react", "react", "react",
        "react", "react", "react", "api", "react", "engineering", "node", "node", "node", "api",
        "api", "api", "engineering", "security", "security", "database", "database", "database",
        "database", "database", "api", "database", "security", "engineering", "security", "deployment",
        "engineering", "testing", "deployment", "engineering", "engineering", "javascript", "database",
        "engineering", "engineering", "engineering"
    ];

    const modules = {
        markup: [
            ["Semantic HTML", "gives page regions meaning to browsers and assistive technology", "marking the primary navigation with a nav element"],
            ["Form labels", "programmatically associate readable text with form controls", "letting screen readers announce an email field's label"],
            ["Alternative text", "provides a text equivalent for meaningful images", "describing a profile photo when the image cannot be seen"],
            ["Document structure", "places metadata in the head and visible content in the body", "keeping a page title in the head and the article in the body"],
            ["Accessible controls", "use native interactive elements with built-in keyboard behavior", "using a button element for an action instead of a clickable div"],
            ["Required attribute", "lets the browser block form submission when a required field is empty", "requiring an email address before a signup form can be submitted"],
            ["Fieldset and legend", "group related form controls and provide a caption for that group", "labeling a group of shipping-method radio choices"],
            ["Button type", "determines whether a button submits a form or performs another action", "adding a row to a form without submitting it"],
            ["Defer script attribute", "runs a downloaded classic script after document parsing is complete", "loading a page script that needs parsed markup without blocking it"],
            ["Accessible name", "gives an interactive control a name that assistive technology can announce", "naming an icon-only search button for screen reader users"]
        ],
        styling: [
            ["CSS cascade", "resolves competing declarations using origin, importance, specificity, and order", "debugging why a more specific selector overrides a rule"],
            ["Flexbox", "lays out items along a row or column with flexible alignment", "centering items in a navigation bar"],
            ["CSS Grid", "places items in a two-dimensional row-and-column layout", "building a dashboard with aligned columns and rows"],
            ["Responsive media query", "applies styles only when a viewport or device condition matches", "switching a multi-column layout to one column on a phone"],
            ["CSS custom property", "stores a reusable value that can be read with var()", "changing a shared brand color from one declaration"],
            ["Box model", "describes content, padding, border, and margin around an element", "finding why an element is wider than its declared content width"],
            ["Box sizing border-box", "includes padding and border inside an element's declared width", "keeping cards at a predictable width when adding padding"],
            ["Focus-visible selector", "styles keyboard focus without requiring the same ring for every pointer click", "making keyboard navigation position visible on a link"],
            ["Sticky positioning", "keeps an element in view after it reaches a scroll threshold", "keeping a section heading visible while reading a long page"],
            ["Grid minmax", "sets a minimum and maximum size range for a CSS Grid track", "making dashboard columns flexible without shrinking below a usable width"]
        ],
        javascript: [
            ["Lexical scope", "limits where a declared binding can be accessed", "keeping a loop variable local with let"],
            ["Strict equality", "compares values without coercing their types", "checking that a numeric API status is exactly 200"],
            ["Array map", "creates a new array by transforming each existing item", "turning product objects into a list of product names"],
            ["Array filter", "creates a new array containing items that pass a predicate", "showing only open tasks from a task list"],
            ["Destructuring", "extracts named properties or positions into variables", "reading id and title from a response object"],
            ["Promise", "represents the eventual completion or failure of an asynchronous operation", "handling a value returned by an asynchronous database request"],
            ["Async function", "returns a promise and allows await inside its function body", "writing asynchronous request logic in a readable sequence"],
            ["Try and catch", "handles an exception thrown while executing a protected block", "showing a useful error when JSON parsing fails"],
            ["Optional chaining", "safely reads a nested property when an intermediate value may be nullish", "reading an optional user's profile name without a crash"],
            ["Array reduce", "combines array items into one accumulated result", "calculating the total price of items in a cart"]
        ],
        browser: [
            ["DOM", "represents a document as nodes that scripts can inspect and update", "changing a heading after a user clicks a button"],
            ["Event delegation", "handles descendant events through a shared ancestor listener", "handling clicks for many dynamically added list items"],
            ["Event bubbling", "propagates an event from its target through ancestor elements", "letting a parent container observe a child button click"],
            ["localStorage", "persists string key-value data in the browser across sessions", "remembering a user's theme preference after reload"],
            ["Form validation", "checks user input against constraints before accepting it", "requiring a valid email before submitting a signup form"],
            ["querySelector", "returns the first element matching a CSS selector in a document", "finding the page's main submit button by its id"],
            ["addEventListener", "registers a function to run when a target receives a named event", "running validation when a form emits its submit event"],
            ["preventDefault", "stops an event's browser-provided default action", "handling a form submission without navigating away"],
            ["data attribute", "stores custom string data on an HTML element for scripts to read", "associating a task id with its delete button"],
            ["sessionStorage", "stores browser key-value data for the lifetime of a tab session", "keeping a temporary multi-step form draft until the tab closes"]
        ],
        react: [
            ["JSX", "lets a component describe UI with JavaScript expressions and markup-like syntax", "rendering a user's name inside a component"],
            ["Props", "pass read-only inputs from a parent component to a child", "giving a reusable button its label and disabled state"],
            ["State", "stores component data whose changes should trigger a render", "updating a counter when its increment button is pressed"],
            ["useEffect cleanup", "undoes an effect such as a subscription or timer when it is no longer needed", "removing a window event listener when a component unmounts"],
            ["Controlled input", "uses React state as the source of truth for an input value", "updating form state on each change event"],
            ["Stable list key", "helps React track which rendered list item corresponds to which data item", "using a database id as the key when rendering a list of courses"],
            ["Functional state update", "computes new state from the previous state value", "incrementing a counter repeatedly without relying on a stale value"],
            ["Conditional rendering", "renders different UI depending on a condition", "showing a loading indicator until a request completes"],
            ["Lifted state", "moves shared state to the closest common parent of components that use it", "keeping a selected filter in sync between a toolbar and results list"],
            ["Custom hook", "packages reusable stateful React logic in a function whose name starts with use", "sharing request-loading state between two components"]
        ],
        node: [
            ["Node.js event loop", "coordinates asynchronous callbacks without blocking ordinary I/O", "serving another request while a file read is pending"],
            ["CommonJS module", "shares Node.js code with require() and module.exports", "exporting a helper function for another server file"],
            ["package.json", "records project metadata, scripts, and dependency declarations", "adding an npm start command for a server"],
            ["Environment variable", "provides configuration to a process without hardcoding it in source", "reading a port number from process.env"],
            ["npm package", "is a reusable dependency installed and managed by the Node package manager", "adding a maintained library to a backend project"],
            ["Node.js stream", "processes data in chunks instead of requiring the entire resource in memory", "sending a large file to a client without loading it all at once"],
            ["Path join", "combines path segments using the current operating system's separators", "building a safe filesystem path to an uploads directory"],
            ["npm lockfile", "records resolved dependency versions for repeatable installs", "keeping development and deployment dependency trees consistent"],
            ["Express Router", "groups related route handlers into a mountable routing module", "organizing all account endpoints under one router"],
            ["Non-blocking I/O", "lets Node.js continue handling work while an I/O operation is pending", "reading a file without stopping the server event loop"]
        ],
        api: [
            ["HTTP GET", "requests a resource and should not change server state", "loading a user's profile from an API"],
            ["HTTP POST", "submits data to create a resource or trigger processing", "creating a new account from submitted form data"],
            ["HTTP status code", "communicates the outcome category of an HTTP request", "returning 404 when a requested record does not exist"],
            ["Express middleware", "runs in the request-response pipeline and can inspect or change the request", "checking an authorization header before a route handler"],
            ["JSON response", "sends structured data using the JSON representation", "returning an array of products from an endpoint"],
            ["Route parameter", "captures a named value from a variable part of a URL path", "reading a course id from /api/courses/42"],
            ["Query parameter", "passes optional filtering or pagination values in a URL query string", "requesting the second page of search results"],
            ["HTTP 201 Created", "indicates that a request successfully created a resource", "responding after a new course has been stored"],
            ["HTTP 204 No Content", "indicates success when the response has no message body", "confirming a resource was deleted without returning a payload"],
            ["Content-Type header", "describes the media type of the representation sent in an HTTP message", "telling a client that an API response contains JSON"]
        ],
        database: [
            ["Primary key", "uniquely identifies a row in a relational table", "using a user id to distinguish accounts"],
            ["SQL JOIN", "combines related rows from tables using a matching condition", "showing each order together with its customer's name"],
            ["MongoDB document", "stores related fields together in a BSON document", "saving a product's name, price, and category as one record"],
            ["MongoDB index", "helps queries find matching documents without scanning the whole collection", "speeding up frequent lookups by a unique email field"],
            ["Mongoose schema", "defines the shape, types, and validation rules for MongoDB documents", "requiring a non-empty title before saving a course"],
            ["MongoDB collection", "groups related documents under one collection name", "storing course documents together in a courses collection"],
            ["Unique index", "prevents two records from having the same indexed value", "ensuring two accounts cannot register the same email address"],
            ["Aggregation pipeline", "passes documents through ordered stages to compute transformed results", "grouping orders by month and calculating monthly revenue"],
            ["Database validation", "rejects stored data that violates declared shape or value rules", "requiring a positive price before accepting a product record"],
            ["SQL foreign key", "links a row to a valid row in another relational table", "ensuring an order references an existing customer"]
        ],
        security: [
            ["Password hashing", "stores a one-way derived password value instead of the original password", "verifying a login with bcrypt compare"],
            ["JWT signature", "lets a server verify that a token was issued by a trusted signer and was not altered", "rejecting a token whose signed claims were modified"],
            ["Authorization", "decides whether an authenticated identity may perform an action", "allowing only an administrator to remove a user"],
            ["Input validation", "checks that untrusted input has the expected shape and allowed values", "rejecting a negative quantity before saving an order"],
            ["Parameterized query", "keeps user-supplied values separate from SQL query structure", "preventing a login field from changing the meaning of a SQL query"],
            ["Cross-site scripting", "is a vulnerability where untrusted content executes as script in another user's browser", "encoding user comments before displaying them as page content"],
            ["Rate limiting", "restricts how often a client can call an endpoint in a time window", "slowing repeated password-guessing requests"],
            ["Least privilege", "grants each account only the permissions needed for its role", "giving a reporting service read access without delete permissions"],
            ["Token expiration", "limits how long a signed access token remains valid", "requiring a user to authenticate again after a session period"],
            ["Cross-site request forgery", "tricks an authenticated browser into submitting an unwanted state-changing request", "requiring a CSRF token on a cookie-authenticated form"]
        ],
        testing: [
            ["Unit test", "checks a small function or module in isolation", "testing a price calculation with fixed inputs"],
            ["Integration test", "checks that multiple modules work together across a boundary", "verifying an API route reads and writes through its database layer"],
            ["Assertion", "states an expected condition that a test must satisfy", "checking that a response status equals 201"],
            ["Regression test", "guards against a previously fixed defect returning", "keeping a test for a bug found in form validation"],
            ["Test fixture", "provides predictable setup data or state for a test", "creating a known user record before an authorization test"],
            ["End-to-end test", "checks a complete user workflow through the application interface", "testing signup, login, and opening a protected dashboard"],
            ["Mock", "replaces a dependency with a controlled stand-in during a test", "simulating a payment provider response without calling the real service"],
            ["Arrange Act Assert", "structures a test into setup, behavior, and expected-result checks", "setting up a cart, adding an item, then checking its total"],
            ["Test coverage", "measures which code was exercised by a test suite", "finding an error-handling branch that no tests execute"],
            ["Deterministic test", "produces the same result when run repeatedly with the same conditions", "using a fixed clock instead of depending on the current time"]
        ],
        deployment: [
            ["Git commit", "records a snapshot of staged changes in repository history", "saving a focused feature change with a descriptive message"],
            ["Git branch", "isolates a line of development from other work", "building a feature without changing the main branch"],
            ["Environment-specific config", "separates development settings from production settings", "using a production database URL only in the deployed environment"],
            ["HTTPS", "encrypts HTTP traffic between a browser and a server using TLS", "protecting credentials sent during sign-in"],
            ["CI pipeline", "automatically runs checks when code changes are pushed", "running tests before a pull request can be merged"],
            [".gitignore", "lists files and paths Git should leave untracked", "excluding local environment files and generated dependencies"],
            ["Merge conflict", "occurs when Git cannot automatically reconcile overlapping changes", "resolving two edits to the same lines before completing a merge"],
            ["Health check", "reports whether a running service is ready to handle requests", "letting a deployment platform detect that an API has started"],
            ["Rollback", "restores a previously working application version after a bad release", "reverting a deployment that causes production errors"],
            ["Build artifact", "is the deployable output produced by a build process", "publishing compiled frontend assets to a web host"]
        ],
        engineering: [
            ["MVC", "separates data concerns, request handling, and presentation responsibilities", "keeping database access out of a route's view-rendering code"],
            ["REST resource", "models an API concept as a resource addressed by a URL", "using /api/courses/42 to address one course"],
            ["Pagination", "splits a large result set into smaller requested portions", "loading 20 job listings at a time"],
            ["File upload validation", "checks uploaded file type and size before accepting it", "rejecting an executable file submitted as a profile image"],
            ["Portfolio case study", "explains a project's problem, decisions, implementation, and outcome", "showing how a deployed app solves a real user workflow"],
            ["Service layer", "keeps application rules in reusable functions separate from transport handlers", "sharing course-enrollment rules between an API route and a background job"],
            ["Acceptance criteria", "describe observable conditions that make a feature complete", "checking a job-search filter returns only matching locations"],
            ["Structured logging", "records events with consistent fields that can be searched and analyzed", "finding a request by its correlation id in production logs"],
            ["README", "documents setup, usage, and important project decisions for other developers", "helping a reviewer run a project locally from a clean clone"],
            ["Idempotent operation", "can be repeated with the same intended effect without creating extra changes", "retrying a safe resource update after a network timeout"]
        ]
    };

    const monthPlan = [
        { title: "Web Foundations", modules: ["markup", "styling", "browser"] },
        { title: "JavaScript Core", modules: ["javascript", "browser", "engineering"] },
        { title: "Modern JavaScript", modules: ["javascript", "api", "testing"] },
        { title: "React Foundations", modules: ["react", "styling", "javascript"] },
        { title: "React Applications", modules: ["react", "api", "testing"] },
        { title: "Node and Express", modules: ["node", "api", "security"] },
        { title: "API Engineering", modules: ["api", "security", "testing"] },
        { title: "Database Development", modules: ["database", "security", "engineering"] },
        { title: "Full Stack Integration", modules: ["database", "api", "engineering"] },
        { title: "Secure Applications", modules: ["security", "testing", "engineering"] },
        { title: "Delivery and Testing", modules: ["deployment", "testing", "engineering"] },
        { title: "Career Capstone", modules: ["engineering", "javascript", "deployment"] }
    ];

    window.FullstackTestData = { weekTopics, weekModules, modules, monthPlan };
})();
