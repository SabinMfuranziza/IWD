// ===== SECTION 4: ROUTING (Q16 - Q20) =====
// We use <MemoryRouter> so each demo keeps its "URL" inside memory and the demos
// do not fight each other. In a real app you would use <BrowserRouter> instead
// (see the note at the bottom of this file).
import { MemoryRouter, Routes, Route, Link, NavLink, useParams, Outlet } from "react-router-dom";

function Home() {
  return <h3>Home page</h3>;
}
function About() {
  return <h3>About page</h3>;
}
function Contact() {
  return <h3>Contact page</h3>;
}

// ---------- Q16: basic router with Home, About, Contact ----------
export function Q16() {
  return (
    <MemoryRouter>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </MemoryRouter>
  );
}

// ---------- Q17: product details page with a URL parameter ----------
function ProductDetails() {
  const { id } = useParams();
  return <h3>Showing product with ID: {id}</h3>;
}

export function Q17() {
  return (
    <MemoryRouter>
      <nav className="nav-links">
        <Link to="/products/1">Product 1</Link>
        <Link to="/products/2">Product 2</Link>
        <Link to="/products/99">Product 99</Link>
      </nav>

      <Routes>
        <Route path="/" element={<p>Pick a product</p>} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </MemoryRouter>
  );
}

// ---------- Q18: navigation bar component ----------
function Navbar() {
  // NavLink is a Link that automatically gets the CSS class "active"
  // when its page is the one being shown. index.css styles that class.
  return (
    <nav className="nav-links">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

export function Q18() {
  return (
    <MemoryRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </MemoryRouter>
  );
}

// ---------- Q19: "Not Found" page ----------
function NotFound() {
  return <h3>404 - Page not found</h3>;
}

export function Q19() {
  return (
    <MemoryRouter>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/does-not-exist">Broken link</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MemoryRouter>
  );
}

// ---------- Q20: nested routes for a blog ----------
function BlogLayout() {
  return (
    <div>
      <h3>Blog</h3>
      <nav className="nav-links">
        <Link to="/blog/1">Post 1</Link>
        <Link to="/blog/2">Post 2</Link>
      </nav>
      <Outlet />
    </div>
  );
}

function BlogPost() {
  const { postId } = useParams();
  return <p>Reading blog post #{postId}</p>;
}

export function Q20() {
  return (
    <MemoryRouter>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/blog">Blog</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogLayout />}>
          <Route index element={<p>Choose a post above</p>} />
          <Route path=":postId" element={<BlogPost />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

/* In a REAL app, main.jsx would look like this instead:

     import { BrowserRouter } from "react-router-dom";
     createRoot(...).render(<BrowserRouter><App /></BrowserRouter>);

   and the <Routes> would live inside App. Same code, but the real browser URL changes. */
