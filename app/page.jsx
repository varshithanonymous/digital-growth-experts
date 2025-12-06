export default function Home() {
  return (
    <>
      <nav>
        <div className="container">
          <h2>Digital Growth Experts</h2>
        </div>
      </nav>

      <div className="hero">
        <div>
          <h1>Digital Growth Experts</h1>
          <p>Empowering brands to thrive in the digital world with tailored solutions and measurable results.</p>
          <a href="#contact" className="btn">Get Started</a>
        </div>
      </div>

      <section>
        <div className="container">
          <h2>Features</h2>
          <div className="grid">
            <div className="card"><h3>SEO Optimization</h3><p>Boost online visibility and drive organic traffic effectively.</p></div>
        <div className="card"><h3>PPC Campaigns</h3><p>Maximize ROI with precise and targeted advertisements.</p></div>
        <div className="card"><h3>Social Engagement</h3><p>Enhance brand presence across social platforms strategically.</p></div>
        <div className="card"><h3>Content Creation</h3><p>Deliver engaging content that converts audiences into customers.</p></div>
        <div className="card"><h3>Custom Websites</h3><p>Design responsive websites focused on user experience and branding.</p></div>
        <div className="card"><h3>Data Insights</h3><p>Leverage analytics to optimize strategies and measure success.</p></div>
          </div>
        </div>
      </section>

      <section style={background: 'rgba(102,126,234,0.03)'}>
        <div className="container">
          <h2>Our Services</h2>
          <div className="grid">
            <div className="card"><h3>Search Engine Optimization</h3><p>Improve rankings and attract organic traffic with expert SEO techniques.</p></div>
        <div className="card"><h3>Social Media Marketing</h3><p>Build connections and grow your audience across key social platforms.</p></div>
        <div className="card"><h3>Web Design & Development</h3><p>Create stunning, responsive sites that align with your brand identity.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>What People Say</h2>
          <div className="grid">
            <div className="card testimonial"><p>"The team exceeded expectations, boosting our online presence and driving measurable growth."</p><h4>Jane Doe</h4><span>CEO</span></div>
        <div className="card testimonial"><p>"Their tailored strategies transformed our campaigns, delivering exceptional results in record time."</p><h4>John Smith</h4><span>Marketing Lead</span></div>
        <div className="card testimonial"><p>"Professional, creative, and results-driven—an agency that truly understands our needs."</p><h4>Emily Johnson</h4><span>Founder</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about">
            <h2>About Us</h2>
            <p>We are a dedicated digital marketing agency committed to helping businesses grow and succeed with customized strategies.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="cta">
            <h2>Get Started Today!</h2>
            <a href="#" className="btn">Contact Us</a>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 Digital Growth Experts. All rights reserved.</p>
      </footer>
    </>
  );
}