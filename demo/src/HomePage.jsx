import './HomePage.css'

const values = [
  { number: '01', title: 'Made for everyday', copy: 'Thoughtful objects that earn their place in your daily rituals.' },
  { number: '02', title: 'Less, but better', copy: 'A small, considered collection chosen for quality and lasting use.' },
  { number: '03', title: 'A little more personal', copy: 'A friendly team here to help you find the right thing.' },
]

export default function HomePage() {
  return (
    <main className="home-page">
      <header className="catalog-header">
        <a className="catalog-brand" href="/">Studio<span>Supply</span></a>
        <nav aria-label="Main navigation">
          <a className="active" href="/" aria-current="page">Home</a>
          <a href="/products">Products</a>
          <a href="/customer">Customer</a>
          <a href="/contact">Contact</a>
          <a href="/demo">React practice</a>
        </nav>
        <a className="home-header-link" href="/products">Explore shop ↗</a>
      </header>

      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="home-eyebrow"><span /> OBJECTS FOR A CONSIDERED LIFE</p>
          <h1>Make room<br />for <em>good things.</em></h1>
          <p className="home-lede">Everyday essentials, selected with care. Pieces that feel right at home and make the ordinary a little more special.</p>
          <a className="home-cta" href="/products">Discover the collection <span aria-hidden="true">↗</span></a>
          <p className="home-edition">A SMALL COLLECTION · BIG ON PURPOSE</p>
        </div>
        <div className="home-hero-art" aria-label="Abstract still life illustration" role="img">
          <div className="home-art-sun" />
          <div className="home-art-vase"><span /></div>
          <div className="home-art-bowl" />
          <div className="home-art-book home-art-book-one" />
          <div className="home-art-book home-art-book-two" />
          <span className="home-art-caption">THE EVERYDAY EDIT — No. 01</span>
        </div>
      </section>

      <section className="home-values" aria-label="Our approach">
        {values.map((value) => (
          <article className="home-value" key={value.number}>
            <span className="home-value-number">{value.number}</span>
            <h2>{value.title}</h2>
            <p>{value.copy}</p>
          </article>
        ))}
      </section>

      <section className="home-invite">
        <p className="home-eyebrow">GOOD THINGS START HERE</p>
        <div><h2>Find your new<br /><em>everyday favourite.</em></h2><a href="/products" aria-label="Browse products">↗</a></div>
      </section>
      <footer className="catalog-footer"><span>CRAFTED WITH INTENTION</span><span>© STUDIO SUPPLY</span></footer>
    </main>
  )
}
