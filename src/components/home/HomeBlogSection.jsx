import { Link } from 'react-router-dom';

const HOME_BLOG_POSTS = [
  {
    to: '/blog/the-art-of-kitchen-arrangement',
    image: '/assets/images/6930a4b5e53eb717ee5a52b0_Blog%20Post%20Image9.webp',
    title: 'The art of kitchen arrangement',
    description: 'Craft your dream kitchen environment with expert insights and clever strategies for an effienct',
  },
  {
    to: '/blog/creating-bookish-sanctuaries',
    image: '/assets/images/6930a49eafffb9c1360d5230_Blog%20Post%20Image8.webp',
    title: 'Creating Bookish Sanctuaries',
    description: 'Discover how to blend clean lines with cozy elements for a balanced minimalist design.',
  },
  {
    to: '/blog/fresh-and-inviting-indoor-space',
    image: '/assets/images/6930a48687a36268465630a9_Blog%20Post%20Image7.webp',
    title: 'Fresh and inviting indoor space',
    description: 'Elevate your walls with curated artwork and strategic placement ideas for a refined space.',
  },
];

const SEE_MORE_ARROW = (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10.3333 7.66656L1 16.9999"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.7214 1.11026L12.0657 1.26077C9.3832 1.50464 8.04194 1.62657 7.7263 2.49838C7.41066 3.3702 8.36298 4.32252 10.2676 6.22716L11.7728 7.73233C13.6774 9.63698 14.6298 10.5893 15.5016 10.2737C16.3734 9.95802 16.4953 8.61676 16.7392 5.93425L16.8897 4.27857C17.0365 2.66342 17.11 1.85585 16.627 1.37293C16.1441 0.890009 15.3365 0.963424 13.7214 1.11026Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function HomeBlogSection() {
  return (
    <section id="blog" className="section blog">
      <div className="container">
        <div className="blog-section-title-wrapper reveal-fade-up">
          <div className="blog-section-title-single">
            <h2 className="section-title">Discover our premium property selection</h2>
          </div>
          <div className="blog-section-button-wrapper">
            <Link to="/blog" className="secondary-button blog-see-more-btn dv-blog-see-more-btn w-inline-block">
              <span className="dv-blog-see-more-btn__text-wrap">
                <span className="dv-blog-see-more-btn__text dv-blog-see-more-btn__text--top">See More</span>
                <span className="dv-blog-see-more-btn__text dv-blog-see-more-btn__text--bottom" aria-hidden="true">
                  See More
                </span>
              </span>
              <span className="dv-blog-see-more-btn__arrow" aria-hidden="true">
                {SEE_MORE_ARROW}
              </span>
            </Link>
          </div>
        </div>

        <div className="blog-content reveal-fade-up">
          <div className="blog-collection-list-wrapper w-dyn-list">
            <div role="list" className="blog-collection-list w-dyn-items">
              {HOME_BLOG_POSTS.map((post) => (
                <div key={post.to} role="listitem" className="blog-collection-item reveal-card w-dyn-item">
                  <div className="blog-post-single">
                    <Link aria-label="image" to={post.to} className="blog-post-image-wrapper w-inline-block">
                      <img src={post.image} loading="lazy" decoding="async" alt={post.title} className="blog-post-image" />
                    </Link>
                    <div className="blog-post-title-description">
                      <Link to={post.to} className="blog-post-title">
                        {post.title}
                      </Link>
                      <p className="blog-post-description">{post.description}</p>
                    </div>
                    <img
                      src="/assets/images/694c4f1a24a240785d359a3c_Blog%20Line.png"
                      loading="lazy"
                      alt="Blog Line"
                      className="blog-post-line"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
