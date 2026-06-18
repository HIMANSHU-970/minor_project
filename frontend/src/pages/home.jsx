function Home() {
  return (
    <div className="home-page">

      <section className="hero">

        <h1>Welcome To HIMKA STORE</h1>

        <p>
          Fashion • Electronics • Lifestyle
        </p>

        <button>Shop Now</button>

      </section>

      <section className="products">

        <div className="product-card">
          <h3>Fashion</h3>
        </div>

        <div className="product-card">
          <h3>Electronics</h3>
        </div>

        <div className="product-card">
          <h3>Accessories</h3>
        </div>

      </section>

    </div>
  );
}

export default Home;