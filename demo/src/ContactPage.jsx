import './ContactPage.css'

export default function Contact() {
    return (
        <main className="contact-page">
            <header className="catalog-header">
                <a className="catalog-brand" href="/">Studio<span>Supply</span></a>
                <nav aria-label="Main navigation">
                    <a href="/">Home</a>
                    <a href="/products">Products</a>
                    <a href="/customer">Customer</a>
                    <a className="active" href="/contact" aria-current="page">Contact</a>
                </nav>
            </header>

            <section className="contact-hero" aria-labelledby="contact-title">
                <p className="contact-eyebrow">WE’RE HERE TO HELP</p>
                <h1 id="contact-title">Let’s start a<br /><em>conversation.</em></h1>
                <p className="contact-lede">Questions about an order, a product, or just want to say hello? We’d love to hear from you.</p>
            </section>

            <section className="contact-content" aria-label="Contact Studio Supply">
                <aside className="contact-details">
                    <div>
                        <p className="contact-label">EMAIL</p>
                        <a href="mailto:hello@studiosupply.com">hello@studiosupply.com</a>
                    </div>
                    <div>
                        <p className="contact-label">RESPONSE TIME</p>
                        <p>Usually within 1–2 business days.</p>
                    </div>
                    <div className="contact-note">
                        <span aria-hidden="true">✳</span>
                        <p>Our small team reads every message. Thanks for getting in touch.</p>
                    </div>
                </aside>

                <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
                    <div className="contact-fields-row">
                        <div className="contact-field">
                            <label htmlFor="contact-name">Your name</label>
                            <input type="text" id="contact-name" name="name" placeholder="Jane Smith" autoComplete="name" required />
                        </div>
                        <div className="contact-field">
                            <label htmlFor="contact-email">Email address</label>
                            <input type="email" id="contact-email" name="email" placeholder="jane@example.com" autoComplete="email" required />
                        </div>
                    </div>
                    <div className="contact-field">
                        <label htmlFor="contact-subject">What’s this about?</label>
                        <select id="contact-subject" name="subject" defaultValue="">
                            <option value="" disabled>Select a topic</option>
                            <option>Order question</option>
                            <option>Product information</option>
                            <option>Returns and exchanges</option>
                            <option>Something else</option>
                        </select>
                    </div>
                    <div className="contact-field">
                        <label htmlFor="contact-message">Your message</label>
                        <textarea id="contact-message" name="message" rows="5" placeholder="Tell us how we can help…" required />
                    </div>
                    <button className="contact-submit" type="submit">Send your message <span aria-hidden="true">↗</span></button>
                    <p className="contact-form-note">We’ll only use your details to reply to your message.</p>
                </form>
            </section>

            <footer className="contact-footer"><span>STUDIO SUPPLY</span><span>GOOD THINGS, THOUGHTFULLY MADE.</span></footer>
        </main>
    )
}
