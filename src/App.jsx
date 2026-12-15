import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/common/Footer';
import { Navbar } from './components/common/Navbar';
import { CartProvider } from './context/CartContext';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { ServicePage } from './pages/ServicePage';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="page-wrapper">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<HomePage />} />

            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about-us.html" element={<AboutPage />} />

            <Route path="/service" element={<ServicePage />} />
            <Route path="/services" element={<ServicePage />} />
            <Route path="/service.html" element={<ServicePage />} />

            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blogs" element={<BlogPage />} />
            <Route path="/blog.html" element={<BlogPage />} />

            <Route
              path="/blog/:slug"
              element={
                <PlaceholderPage
                  heading="Journal Article"
                  description="Full editorial article view is being finalized. Visit the Blog & Insight collection to explore all curated topics."
                />
              }
            />
            <Route
              path="/project"
              element={
                <PlaceholderPage
                  heading="Portfolio Projects"
                  description="Our dedicated full portfolio archive is in progress. Browse featured transformations on the Home and Service pages."
                />
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <PlaceholderPage
                  heading="Project Case Study"
                  description="Detailed project imagery and architectural notes for this residence are being compiled."
                />
              }
            />
            <Route
              path="/pricing"
              element={
                <PlaceholderPage
                  heading="Pricing Packages"
                  description="Compare Starter, Standard, and Premium interior design packages from our Home page Pricing section."
                />
              }
            />
            <Route
              path="/pricing/:slug"
              element={
                <PlaceholderPage
                  heading="Package Details"
                  description="Detailed package deliverables and consultation scheduling can be requested via our contact form."
                />
              }
            />
            <Route
              path="/shop"
              element={
                <PlaceholderPage
                  heading="Decor Vista Shop"
                  description="Our curated furniture and home decor catalog will launch soon."
                />
              }
            />
            <Route
              path="/product/:slug"
              element={
                <PlaceholderPage
                  heading="Product Details"
                  description="Bespoke piece specifications and ordering options are coming soon."
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <PlaceholderPage
                  heading="Checkout"
                  description="Online checkout is currently in preview. Contact our studio directly to commission pieces or packages."
                />
              }
            />
            <Route
              path="/utility-pages/:slug"
              element={
                <PlaceholderPage
                  heading="Studio Documentation"
                  description="Decor Vista design system guidelines, licensing, and release notes are being updated."
                />
              }
            />
            <Route
              path="/401"
              element={
                <PlaceholderPage
                  code="401"
                  heading="Protected Access"
                  description="This area requires studio authorization."
                />
              }
            />
            <Route
              path="/404"
              element={
                <PlaceholderPage
                  code="404"
                  heading="Page Not Found"
                  description="The page you are looking for does not exist or has been moved."
                />
              }
            />
            <Route
              path="*"
              element={
                <PlaceholderPage
                  code="404"
                  heading="Page Not Found"
                  description="The page you are looking for does not exist or has been moved."
                />
              }
            />
          </Routes>
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
