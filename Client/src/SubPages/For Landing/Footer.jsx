const Footer = () => {
  return (
    <section id="Footer">
      <div className="container">
        <div>
          <h1>MONOLITH</h1>
          <p>
            THE ARCHITECTURAL CLOTHING PROJECT. BORN IN THE METROPOLIS, DESIGNED
            FOR THE UNKNOWN.
          </p>
        </div>
        <div>
          <h2>SHOP</h2>
          <div className="flex flex-col mt-2">
            <a href="">New Arrivals</a>
            <a href="">Best Sellers</a>
            <a href="">Trending</a>
            <a href="">Accessories</a>
          </div>
        </div>
        <div>
          <h2>CONNECT</h2>
          <div className="flex flex-col mt-2">
            <a href="http://instagram.com" target="_blank">
              Instagram
            </a>
            <a href="http://facebook.com" target="_blank">
              Facebook
            </a>
            <a href="http://x.com" target="_blank">
              X
            </a>
            <a href="http://tiktok.com" target="_blank">
              Tiktok
            </a>
          </div>
        </div>
        <div>
          <h2>LEGAL</h2>
          <div className="flex flex-col mt-2">
            <a href="">Terms Of Service</a>
            <a href="">Privacy Policy</a>
            <a href="">Shipping & Return</a>
            <a href="">Cookie Settings</a>
          </div>
        </div>
      </div>
      <div className="flex justify-between w-[80%]">
        <p className="text-gray-700 tracking-widest text-sm">
            © 2024 KINETIC MONOLITH. ALL RIGHTS RESERVED.
        </p>
        <p className="text-gray-700 tracking-widest text-sm flex gap-6">
            <p>EN</p>
            <p>PKR</p>
        </p>
      </div>
    </section>
  );
};

export default Footer;
