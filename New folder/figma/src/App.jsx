import { useEffect, useState } from 'react'
import './App.css'

const categories = [
  {
    name: 'Men',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85',
    className: 'category-men',
  },
  {
    name: 'Women',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85',
    className: 'category-women',
  },
  {
    name: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=85',
    className: 'category-accessories',
  },
  {
    name: 'Kids',
    image:
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=85',
    className: 'category-kids',
  },
]

const products = [
  {
    name: 'Structured Utility Jacket',
    category: 'Outerwear',
    price: '$145',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Oversized Poplin Shirt',
    category: 'Essentials',
    price: '$88',
    image:
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Tailored Wide-Leg Trousers',
    category: 'Bottoms',
    price: '$120',
    image:
      'https://images.unsplash.com/photo-1506629905607-d9d9b75c0b6c?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Monochrome Leather Boots',
    category: 'Footwear',
    price: '$195',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85',
  },
]

function Icon({ name }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'search') {
    return (
      <svg {...common}>
        <circle cx="10.8" cy="10.8" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
    )
  }
  if (name === 'heart') {
    return (
      <svg {...common}>
        <path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z" />
      </svg>
    )
  }
  if (name === 'user') {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  )
}

const accessoryProducts = [
  {
    name: 'Obsidian Leather Tote',
    category: 'Accessories',
    price: 450,
    rating: '4.9',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85',
    color: 'black',
  },
  {
    name: 'Aero Silver Hoops',
    category: 'Accessories',
    price: 120,
    rating: '4.7',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85',
    color: 'white',
    badge: 'New',
  },
  {
    name: 'Vanguard Shades',
    category: 'Accessories',
    price: 185,
    originalPrice: 220,
    rating: '4.5',
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
    color: 'black',
    badge: 'Sale',
  },
  {
    name: 'Monochrome Silk Scarf',
    category: 'Accessories',
    price: 85,
    rating: '5.0',
    image:
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85',
    color: 'gray',
  },
]

const initialCart = [
  {
    id: 'tailored-blazer',
    name: 'Tailored Black Blazer',
    category: 'Size: M | Color: Onyx',
    price: 280,
    originalPrice: 350,
    quantity: 1,
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=85',
  },
  {
    id: 'leather-sneaker',
    name: 'Minimalist Leather Sneaker',
    category: 'Size: 42 | Color: Pure White',
    price: 120,
    originalPrice: 150,
    quantity: 1,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=85',
  },
]

const woolCoatImages = [
  'https://images.unsplash.com/photo-1548624149-f6b5c3b5c4f5?auto=format&fit=crop&w=1200&q=90',
  'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=90',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90',
]

const initialWishlist = [
  {
    id: 'structured-wool-coat',
    name: 'Structured Wool Coat',
    category: 'Outerwear',
    price: 890,
    status: 'In Stock',
    image: woolCoatImages[0],
  },
  {
    id: 'essential-leather-tote',
    name: 'Essential Leather Tote',
    category: 'Accessories',
    price: 450,
    status: 'In Stock',
    image: accessoryProducts[0].image,
  },
  {
    id: 'chronograph-zero',
    name: 'Chronograph Zero',
    category: 'Jewelry',
    price: 320,
    status: 'Low Stock',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 'aero-trainer',
    name: 'Aero Trainer',
    category: 'Footwear',
    price: 210,
    status: 'Out of Stock',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85',
  },
]

function money(amount) {
  return `$${amount.toFixed(2)}`
}

function AboutPage() {
  const architects = [
    {
      name: 'Elena Rostova',
      title: 'Creative Director',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Marcus Chen',
      title: 'Head of Design',
      image:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
    },
    {
      name: 'Sarah Jenkins',
      title: 'Textile Engineer',
      image:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85',
    },
  ]

  return (
    <main className="brand-page about-page">
      <section className="about-hero">
        <div className="about-intro">
          <h1>High-fashion utility for the modern era.</h1>
          <p>
            We believe in paring down the excess to reveal the structural
            brilliance of true design. Minimalism is not a lack of something,
            but the perfect amount of everything.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1500&q=90"
          alt="FashionHub spring collection"
        />
      </section>

      <section className="about-stats" aria-label="FashionHub at a glance">
        <div><strong>1.2M+</strong><span>Satisfied customers</span></div>
        <div><strong>45</strong><span>Countries served</span></div>
        <div><strong>2018</strong><span>Year founded</span></div>
        <div><strong>0%</strong><span>Carbon offset goal</span></div>
      </section>

      <section className="brand-section narrative-section">
        <h2>The Narrative</h2>
        <div className="narrative-grid">
          <article className="mission-card">
            <span className="narrative-mark" aria-hidden="true">◉</span>
            <div>
              <h3>Our Mission</h3>
              <p>
                To democratize structural fashion by engineering garments
                that are as durable as they are conceptually striking. We
                build wardrobes, not seasons.
              </p>
            </div>
          </article>
          <article className="vision-card">
            <img
              src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85"
              alt=""
              loading="lazy"
            />
            <div>
              <h3>Our Vision</h3>
              <p>
                A future where utility and high-end aesthetics are
                indistinguishable.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="brand-section architects-section">
        <h2>The Architects</h2>
        <div className="architect-grid">
          {architects.map((person) => (
            <article key={person.name}>
              <img src={person.image} alt={person.name} loading="lazy" />
              <h3>{person.name}</h3>
              <p>{person.title}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function sendMessage(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="brand-page contact-page">
      <header className="contact-heading">
        <h1>Get in Touch</h1>
        <p>
          We are here to assist you with styling advice, order inquiries, or any
          other questions. Reach out to our dedicated concierge team.
        </p>
      </header>
      <div className="contact-layout">
        <div className="contact-information">
          <section className="contact-card">
            <h2>Concierge Details</h2>
            <div className="contact-detail">
              <span aria-hidden="true">♧</span>
              <p><small>Phone</small><a href="tel:+18005550199">+1 (800) 555-0199</a></p>
            </div>
            <div className="contact-detail">
              <span aria-hidden="true">✉</span>
              <p><small>Email</small><a href="mailto:concierge@fashionhub.com">concierge@fashionhub.com</a></p>
            </div>
            <div className="contact-detail">
              <span aria-hidden="true">⌖</span>
              <p><small>Flagship Studio</small>100 High Street, Suite 400<br />New York, NY 10001</p>
            </div>
            <div className="contact-detail">
              <span aria-hidden="true">◷</span>
              <p><small>Opening Hours</small>Mon - Fri: 10:00 AM - 7:00 PM<br />Sat - Sun: Closed</p>
            </div>
          </section>

          <section className="faq-section">
            <h2>Frequently Asked Questions</h2>
            <details>
              <summary>What is your return policy?</summary>
              <p>Unused items can be returned within 30 days of delivery.</p>
            </details>
            <details>
              <summary>Do you ship internationally?</summary>
              <p>Yes, we ship to more than 45 countries worldwide.</p>
            </details>
            <details>
              <summary>How can I track my order?</summary>
              <p>Once shipped, you will receive a tracking link by email.</p>
            </details>
          </section>
        </div>

        <div className="contact-form-column">
          <form className="contact-form" onSubmit={sendMessage}>
            <div className="contact-form-fields">
              <label>
                <span>Full Name</span>
                <input autoComplete="name" placeholder="Jane Doe" required />
              </label>
              <label>
                <span>Email Address</span>
                <input autoComplete="email" placeholder="jane@example.com" required type="email" />
              </label>
              <label className="contact-full">
                <span>Subject</span>
                <select defaultValue="Order Inquiry">
                  <option>Order Inquiry</option>
                  <option>Styling Advice</option>
                  <option>Returns &amp; Exchanges</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="contact-full">
                <span>Message</span>
                <textarea placeholder="How can we help you?" required rows="5" />
              </label>
            </div>
            <button className="primary-action" type="submit">Send Message</button>
            {submitted && (
              <p className="contact-success" role="status">
                Thank you. Your message has been received.
              </p>
            )}
          </form>
          <div className="map-illustration" role="img" aria-label="Map showing the FashionHub flagship studio in New York">
            <span className="map-park">WASHINGTON<br />SQUARE PARK</span>
            <span className="map-road map-road-one" />
            <span className="map-road map-road-two" />
            <span className="map-road map-road-three" />
            <span className="map-street street-one">W 4th Street</span>
            <span className="map-street street-two">MacDougal St</span>
            <span className="map-pin">⌖</span>
            <span className="map-label">FashionHub Flagship Studio</span>
          </div>
        </div>
      </div>
    </main>
  )
}

function WishlistPage({ wishlist, onRemove, onAddToBag }) {
  return (
    <main className="brand-page wishlist-page">
      <header className="wishlist-heading">
        <h1>Your Wishlist</h1>
        <p>{wishlist.length} items</p>
      </header>
      {wishlist.length ? (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <article className="wishlist-card" key={item.id}>
              <div className="wishlist-image">
                <img src={item.image} alt={item.name} />
                <button
                  aria-label={`Remove ${item.name} from wishlist`}
                  onClick={() => onRemove(item.id)}
                  type="button"
                >
                  ×
                </button>
              </div>
              <p className="wishlist-category">{item.category}</p>
              <h2>{item.name}</h2>
              <p className={item.price >= 450 ? 'wishlist-price sale-price' : 'wishlist-price'}>
                {money(item.price)}
              </p>
              <p className={`wishlist-stock stock-${item.status.toLowerCase().replaceAll(' ', '-')}`}>
                <span aria-hidden="true">●</span> {item.status}
              </p>
              {item.status === 'Out of Stock' ? (
                <button className="wishlist-add unavailable" disabled type="button">
                  Out of Stock
                </button>
              ) : (
                <button
                  className="wishlist-add"
                  onClick={() =>
                    onAddToBag({
                      id: item.id,
                      name: item.name,
                      category: item.category,
                      price: item.price,
                      quantity: 1,
                      image: item.image,
                    })
                  }
                  type="button"
                >
                  Add to Cart
                </button>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-wishlist">
          <p>Your wishlist is ready for a few favorites.</p>
          <a className="primary-action" href="/accessories">Explore accessories</a>
        </div>
      )}
    </main>
  )
}

function AccountPage({ mode }) {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const isRegister = mode === 'register'

  function submitAccount(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const password = form.get('password')
    const confirmation = form.get('confirm-password')
    if (isRegister && password !== confirmation) {
      setMessage('Your passwords do not match.')
      return
    }
    setMessage(
      isRegister
        ? 'Your account details are ready. Account creation is not connected yet.'
        : 'You are signed in for this demo. Authentication is not connected yet.',
    )
  }

  return (
    <main className={`account-page${isRegister ? ' register-page' : ' login-page'}`}>
      <section className="account-card">
        <header>
          <a className="wordmark" href="/">FashionHub</a>
          <p>{isRegister ? 'Create your account.' : 'Welcome back. Please enter your details.'}</p>
        </header>
        <form onSubmit={submitAccount}>
          {isRegister && (
            <label>
              <span>Full Name</span>
              <input autoComplete="name" name="full-name" placeholder="Jane Doe" required />
            </label>
          )}
          <label>
            <span>Email</span>
            <input
              autoComplete="email"
              name="email"
              placeholder={isRegister ? 'jane@example.com' : 'Enter your email'}
              required
              type="email"
            />
          </label>
          {isRegister && (
            <label>
              <span>Phone</span>
              <input autoComplete="tel" name="phone" placeholder="+1 (555) 000-0000" type="tel" />
            </label>
          )}
          <label>
            <span>Password</span>
            <span className="password-input">
              <input
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                minLength="8"
                name="password"
                placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
                required
                type={showPassword ? 'text' : 'password'}
              />
              {!isRegister && (
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  {showPassword ? 'Hide' : '◉'}
                </button>
              )}
            </span>
          </label>
          {isRegister ? (
            <label>
              <span>Confirm Password</span>
              <input
                autoComplete="new-password"
                minLength="8"
                name="confirm-password"
                placeholder="Re-enter your password"
                required
                type="password"
              />
            </label>
          ) : (
            <div className="login-options">
              <label><input type="checkbox" /> Remember Me</label>
              <a href="mailto:concierge@fashionhub.com?subject=Password%20reset">Forgot Password?</a>
            </div>
          )}
          <button className="primary-action account-submit" type="submit">
            {isRegister ? 'Register' : 'Login'} <span aria-hidden="true">→</span>
          </button>
          {!isRegister && (
            <>
              <div className="account-divider"><span>Or continue with</span></div>
              <div className="social-login">
                <button type="button" onClick={() => setMessage('Google sign-in is not connected yet.')}>◎ &nbsp; Google</button>
                <button type="button" onClick={() => setMessage('Facebook sign-in is not connected yet.')}>◉ &nbsp; Facebook</button>
              </div>
            </>
          )}
          {message && <p className="account-message" role="status">{message}</p>}
        </form>
        <footer>
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <a href={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Log In' : 'Register'}
          </a>
        </footer>
      </section>
    </main>
  )
}

function ProductDetailPage({ onAddToBag }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('38')
  const [quantity, setQuantity] = useState(1)

  function addAndContinue() {
    onAddToBag({
      id: 'structured-wool-coat',
      name: 'Structured Wool Coat',
      category: `Size: ${selectedSize} (FR) | Color: Obsidian Black`,
      price: 1250,
      quantity,
      image: woolCoatImages[selectedImage],
    })
    window.location.href = '/cart'
  }

  return (
    <main className="shopping-page product-detail-page">
      <div className="breadcrumb">
        <a href="/">Women</a>
        <span aria-hidden="true">›</span>
        <a href="/#new-arrivals">Outerwear</a>
        <span aria-hidden="true">›</span>
        <span>Structured Wool Coat</span>
      </div>
      <div className="product-detail-layout">
        <div className="product-gallery">
          <div className="product-thumbnails">
            {woolCoatImages.map((image, index) => (
              <button
                aria-label={`View product image ${index + 1}`}
                aria-pressed={selectedImage === index}
                className={selectedImage === index ? 'selected' : ''}
                key={image}
                onClick={() => setSelectedImage(index)}
                type="button"
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>
          <div className="product-main-image">
            <img src={woolCoatImages[selectedImage]} alt="Structured camel wool coat" />
          </div>
        </div>

        <section className="product-purchase">
          <div className="product-brand-row">
            <p className="eyebrow">Maison Luxe</p>
            <button type="button" className="product-love" aria-label="Add to wishlist">
              <Icon name="heart" />
            </button>
          </div>
          <h1>Structured Wool Coat</h1>
          <div className="review-line">
            <span className="rating-stars" aria-label="5 out of 5 stars">★★★★★</span>
            <span>4.8 (124 Reviews)</span>
            <span className="stock-status">● In Stock</span>
          </div>
          <p className="detail-price">$1,250.00</p>

          <div className="detail-choice">
            <p>Color: Obsidian Black</p>
            <div className="color-options" aria-label="Available colors">
              <button className="color-swatch is-selected" aria-label="Obsidian Black" type="button" />
              <button className="color-swatch detail-swatch-stone" aria-label="Warm Stone" type="button" />
              <button className="color-swatch detail-swatch-gray" aria-label="Slate Gray" type="button" />
            </div>
          </div>

          <div className="detail-choice">
            <div className="size-label-row">
              <p>Size: {selectedSize} (FR)</p>
              <a href="#size-guide">Size Guide</a>
            </div>
            <div className="size-options">
              {['34', '36', '38', '40', '42'].map((size) => (
                <button
                  aria-pressed={selectedSize === size}
                  className={selectedSize === size ? 'selected' : ''}
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-choice quantity-choice">
            <p>Quantity</p>
            <div className="quantity-control">
              <button
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                type="button"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQuantity((current) => current + 1)}
                type="button"
              >
                +
              </button>
            </div>
          </div>

          <div className="purchase-buttons">
            <button className="primary-action" onClick={addAndContinue} type="button">
              Add to Cart
            </button>
            <button className="secondary-action" onClick={addAndContinue} type="button">
              Buy Now
            </button>
          </div>

          <div className="product-accordions">
            <details open>
              <summary>Description</summary>
              <p>
                An architectural approach to winter outerwear. This
                structured coat is crafted from a dense, premium wool blend
                that maintains its sharp lines while offering exceptional
                warmth. Featuring a hidden placket, minimal hardware, and an
                oversized lapel for a modern silhouette.
              </p>
            </details>
            <details id="size-guide">
              <summary>Details &amp; Care</summary>
              <p>Premium wool blend. Dry clean only. Made with care for years of wear.</p>
            </details>
            <details>
              <summary>Shipping &amp; Returns</summary>
              <p>Complimentary shipping. Easy returns within 30 days of delivery.</p>
            </details>
          </div>
        </section>
      </div>
    </main>
  )
}

function OrderSummary({ cart, discount, onCheckout, children }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discountAmount = Math.round(subtotal * discount * 100) / 100
  const tax = Math.round(subtotal * 0.073 * 100) / 100
  const total = subtotal - discountAmount + tax

  return (
    <aside className="order-summary">
      <h2>Order Summary</h2>
      <div className="summary-line">
        <span>Subtotal ({cart.reduce((count, item) => count + item.quantity, 0)} items)</span>
        <strong>{money(subtotal)}</strong>
      </div>
      <div className="summary-line">
        <span>Estimated Tax</span>
        <strong>{money(tax)}</strong>
      </div>
      <div className="summary-line">
        <span>Shipping</span>
        <strong className="free-shipping">Complimentary</strong>
      </div>
      {discount > 0 && (
        <div className="summary-line discount-line">
          <span>Discount Applied (WELCOME10)</span>
          <strong>−{money(discountAmount)}</strong>
        </div>
      )}
      <div className="summary-total">
        <span>Total</span>
        <span className="old-total">{money(subtotal + tax)}</span>
        <strong>{money(total)}</strong>
      </div>
      {children}
      {onCheckout && (
        <a className="primary-action summary-checkout" href="/checkout">
          Proceed to Checkout <span aria-hidden="true">→</span>
        </a>
      )}
      {onCheckout && <p className="secure-note">Secure checkout powered by Stripe.</p>}
    </aside>
  )
}

function CartPage({ cart, onQuantityChange, onRemove }) {
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoMessage, setPromoMessage] = useState('')
  const discount = promoApplied ? 0.1 : 0

  function applyPromo(event) {
    event.preventDefault()
    if (promoCode.trim().toUpperCase() === 'WELCOME10') {
      setPromoApplied(true)
      setPromoMessage('WELCOME10 applied — 10% off your order.')
    } else {
      setPromoMessage('Enter the valid code WELCOME10 to apply your discount.')
    }
  }

  return (
    <main className="shopping-page cart-page">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your bag is waiting for something special.</p>
          <a className="primary-action" href="/">Continue Shopping</a>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Items in your cart">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h2>{item.name}</h2>
                  <p>{item.category}</p>
                  <div className="quantity-control">
                    <button
                      aria-label={`Decrease ${item.name} quantity`}
                      disabled={item.quantity <= 1}
                      onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                      type="button"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-side">
                  <p className="cart-item-price">
                    {item.originalPrice && <del>{money(item.originalPrice)}</del>}
                    <strong>{money(item.price)}</strong>
                  </p>
                  <button className="remove-item" onClick={() => onRemove(item.id)} type="button">
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>
          <section className="cart-summary-wrap">
            <OrderSummary cart={cart} discount={discount} onCheckout>
              <form className="promo-form" onSubmit={applyPromo}>
                <label className="visually-hidden" htmlFor="promo-code">Promo code</label>
                <input
                  id="promo-code"
                  onChange={(event) => setPromoCode(event.target.value)}
                  placeholder="Promo Code"
                  value={promoCode}
                />
                <button disabled={promoApplied} type="submit">
                  Apply
                </button>
                {promoMessage && (
                  <p className={promoApplied ? 'promo-success' : 'promo-error'} role="status">
                    {promoMessage}
                  </p>
                )}
              </form>
            </OrderSummary>
          </section>
        </div>
      )}
    </main>
  )
}

function CheckoutPage({ cart, onComplete }) {
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [expressMethod, setExpressMethod] = useState('')
  const [discount, setDiscount] = useState(0)
  const [promoCode, setPromoCode] = useState('')

  function applyPromo(event) {
    event.preventDefault()
    setDiscount(promoCode.trim().toUpperCase() === 'WELCOME10' ? 0.1 : 0)
  }

  function submitOrder(event) {
    event.preventDefault()
    onComplete()
    window.location.href = '/order-confirmation'
  }

  return (
    <main className="shopping-page checkout-page">
      <div className="checkout-heading">
        <a href="/cart">← Return to cart</a>
        <span>♙ Secure Checkout</span>
      </div>
      <div className="checkout-steps" aria-label="Checkout progress">
        {['Cart', 'Shipping', 'Payment', 'Confirmation'].map((step, index) => (
          <div className={`checkout-step${index < 2 ? ' step-complete' : ''}${index === 1 ? ' step-current' : ''}`} key={step}>
            <span>{index < 2 ? '✓' : index + 1}</span>
            <small>{step}</small>
          </div>
        ))}
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submitOrder}>
          <section className="express-checkout">
            <h1>Express Checkout</h1>
            <div>
              <button
                className={expressMethod === 'shop' ? 'express-shop selected' : 'express-shop'}
                onClick={() => setExpressMethod('shop')}
                type="button"
              >
                Shop Pay
              </button>
              <button
                className={expressMethod === 'paypal' ? 'express-paypal selected' : 'express-paypal'}
                onClick={() => setExpressMethod('paypal')}
                type="button"
              >
                PayPal
              </button>
            </div>
            <p>Or continue below</p>
          </section>

          <div className="checkout-section-heading">
            <h2>Shipping Address</h2>
            <a href="#shipping-address">Log in for faster checkout</a>
          </div>
          <section className="address-fields" id="shipping-address">
            <label>
              <span>First Name</span>
              <input autoComplete="given-name" placeholder="Jane" required />
            </label>
            <label>
              <span>Last Name</span>
              <input autoComplete="family-name" placeholder="Doe" required />
            </label>
            <label className="field-full">
              <span>Email Address</span>
              <input autoComplete="email" placeholder="jane.doe@example.com" required type="email" />
            </label>
            <label className="field-full">
              <span>Street Address</span>
              <input autoComplete="street-address" placeholder="123 Fashion Ave, Apt 4B" required />
            </label>
            <label>
              <span>City</span>
              <input autoComplete="address-level2" placeholder="New York" required />
            </label>
            <label>
              <span>State / Province</span>
              <select autoComplete="address-level1" defaultValue="" required>
                <option disabled value="">Select State</option>
                <option>California</option>
                <option>New York</option>
                <option>Texas</option>
              </select>
            </label>
            <label>
              <span>ZIP / Postal Code</span>
              <input autoComplete="postal-code" placeholder="10001" required />
            </label>
          </section>
          <label className="save-address">
            <input type="checkbox" />
            <span>Save this information for next time</span>
          </label>

          <section className="payment-section">
            <div className="payment-heading">
              <h2>Payment Method</h2>
              <span>Step 3</span>
            </div>
            <label className="payment-option">
              <input
                checked={paymentMethod === 'card'}
                name="payment"
                onChange={() => setPaymentMethod('card')}
                type="radio"
              />
              <span>Credit / Debit Card</span>
              <span className="card-logos">▰ ▰</span>
            </label>
            {paymentMethod === 'card' && (
              <div className="card-fields">
                <input aria-label="Card number" autoComplete="cc-number" inputMode="numeric" placeholder="▤  Card number" required />
                <div>
                  <input aria-label="Expiration date" autoComplete="cc-exp" placeholder="MM / YY" required />
                  <input aria-label="Security code" autoComplete="cc-csc" placeholder="CVC" required />
                </div>
                <input aria-label="Name on card" autoComplete="cc-name" placeholder="Name on card" required />
              </div>
            )}
            {[
              ['wallet', 'UPI / Mobile Wallet'],
              ['cod', 'Cash on Delivery (COD)'],
            ].map(([value, label]) => (
              <label className="payment-option" key={value}>
                <input
                  checked={paymentMethod === value}
                  name="payment"
                  onChange={() => setPaymentMethod(value)}
                  type="radio"
                />
                <span>{label}</span>
              </label>
            ))}
          </section>
          <button className="primary-action checkout-submit" type="submit">
            Continue to Payment <span aria-hidden="true">→</span>
          </button>
          <p className="secure-note">♧ Payments are secure and encrypted.</p>
        </form>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>
          <div className="checkout-summary-items">
            {cart.slice(0, 2).map((item) => (
              <div className="checkout-summary-item" key={item.id}>
                <span className="checkout-item-image">
                  <img src={item.image} alt="" />
                  <small>{item.quantity}</small>
                </span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                </div>
                <strong>{money(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <form className="checkout-promo" onSubmit={applyPromo}>
            <label className="visually-hidden" htmlFor="checkout-promo">Discount code</label>
            <input
              id="checkout-promo"
              onChange={(event) => setPromoCode(event.target.value)}
              placeholder="Discount code"
              value={promoCode}
            />
            <button type="submit">Apply</button>
          </form>
          <OrderSummary cart={cart} discount={discount} />
        </aside>
      </div>
    </main>
  )
}

function ConfirmationPage() {
  const orderNumber = localStorage.getItem('fashionhub-order') || '#FH-8942-XCV'

  return (
    <main className="confirmation-page">
      <section className="confirmation-card">
        <div className="confirmation-check" aria-hidden="true">✓</div>
        <h1>Thank you for your order!</h1>
        <p className="confirmation-subtitle">
          Your order has been confirmed and is now being processed.
        </p>
        <div className="order-number">
          <div>
            <span>Order Number</span>
            <strong>{orderNumber}</strong>
          </div>
          <div>
            <span>Date</span>
            <strong>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</strong>
          </div>
        </div>
        <div className="delivery-progress">
          <h2>Estimated Arrival</h2>
          <div className="delivery-track">
            {[
              ['Confirmed', 'Oct 24'],
              ['Processing', 'Est. Oct 26'],
              ['Delivery', 'Est. Oct 28'],
            ].map(([label, date], index) => (
              <div className={index === 0 ? 'delivery-stage active' : 'delivery-stage'} key={label}>
                <span>{index === 0 ? '✓' : '◉'}</span>
                <strong>{label}</strong>
                <small>{date}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="confirmation-actions">
          <a className="primary-action" href="/">Continue Shopping</a>
          <button className="secondary-action" onClick={() => window.print()} type="button">
            ♧ &nbsp; Download Invoice
          </button>
        </div>
      </section>
    </main>
  )
}

function AccessoriesPage({ onAddToBag }) {
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedColor, setSelectedColor] = useState('')
  const [priceLimit, setPriceLimit] = useState(1000)
  const [appliedFilters, setAppliedFilters] = useState(null)
  const [sortOrder, setSortOrder] = useState('newest')
  const [page, setPage] = useState(1)
  const [favorites, setFavorites] = useState([])

  const visibleProducts = accessoryProducts
    .filter((product) => {
      if (!appliedFilters) return true
      const categoryMatch =
        appliedFilters.categories.length === 0 ||
        appliedFilters.categories.includes(product.category)
      const colorMatch =
        appliedFilters.color === '' || product.color === appliedFilters.color
      return categoryMatch && colorMatch && product.price <= appliedFilters.priceLimit
    })
    .sort((first, second) =>
      sortOrder === 'price-low'
        ? first.price - second.price
        : sortOrder === 'price-high'
          ? second.price - first.price
          : accessoryProducts.indexOf(first) - accessoryProducts.indexOf(second),
    )

  function toggleCategory(category) {
    setSelectedCategories((selected) =>
      selected.includes(category)
        ? selected.filter((item) => item !== category)
        : [...selected, category],
    )
  }

  function toggleFavorite(name) {
    setFavorites((selected) =>
      selected.includes(name)
        ? selected.filter((item) => item !== name)
        : [...selected, name],
    )
  }

  return (
    <main className="catalog-page">
      <div className="breadcrumb">
        <a href="/">Home</a>
        <span aria-hidden="true">›</span>
        <a href="/#categories">Catalog</a>
        <span aria-hidden="true">›</span>
        <span>Accessories</span>
      </div>

      <div className="catalog-layout">
        <aside className="filter-panel" aria-label="Product filters">
          <h1>Filters</h1>
          <fieldset>
            <legend>Category</legend>
            {['All Categories', 'Clothing', 'Footwear', 'Accessories'].map(
              (category, index) => (
                <label className="filter-option" key={category}>
                  <input
                    type="checkbox"
                    checked={
                      index === 0
                        ? selectedCategories.length === 0
                        : selectedCategories.includes(category)
                    }
                    onChange={() => {
                      if (index === 0) setSelectedCategories([])
                      else toggleCategory(category)
                    }}
                  />
                  <span>{category}</span>
                </label>
              ),
            )}
          </fieldset>

          <fieldset className="price-filter">
            <legend>Price</legend>
            <input
              aria-label="Maximum price"
              className="price-slider"
              type="range"
              min="0"
              max="1000"
              step="10"
              value={priceLimit}
              onChange={(event) => setPriceLimit(Number(event.target.value))}
            />
            <div className="price-range">
              <span>$0</span>
              <span>{priceLimit === 1000 ? '$1,000+' : `$${priceLimit}`}</span>
            </div>
          </fieldset>

          <fieldset className="color-filter">
            <legend>Color</legend>
            <div className="color-options" role="group" aria-label="Choose color">
              {[
                ['black', '#080808'],
                ['white', '#fff'],
                ['cream', '#f5f2dc'],
                ['gray', '#898989'],
              ].map(([color, value]) => (
                <button
                  aria-label={color}
                  aria-pressed={selectedColor === color}
                  className={`color-swatch${selectedColor === color ? ' is-selected' : ''}`}
                  key={color}
                  onClick={() =>
                    setSelectedColor((current) => (current === color ? '' : color))
                  }
                  style={{ '--swatch-color': value }}
                  type="button"
                />
              ))}
            </div>
          </fieldset>
          <button
            className="apply-filters"
            type="button"
            onClick={() =>
              setAppliedFilters({
                categories: selectedCategories,
                color: selectedColor,
                priceLimit,
              })
            }
          >
            Apply Filters
          </button>
        </aside>

        <section className="catalog-results" aria-label="Accessories products">
          <div className="catalog-toolbar">
            <p>
              Showing 1–{visibleProducts.length === 0 ? 0 : 12} of{' '}
              {visibleProducts.length === 0 ? 0 : 48} products
            </p>
            <label className="sort-control">
              <span>Sort by:</span>
              <select
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="catalog-product-grid">
              {visibleProducts.map((product) => (
                <article className="catalog-product" key={product.name}>
                  <div className="catalog-image">
                    <img src={product.image} alt={product.name} />
                    {product.badge && (
                      <span className={`catalog-badge badge-${product.badge.toLowerCase()}`}>
                        {product.badge}
                      </span>
                    )}
                    <button
                      className={`favorite-button${favorites.includes(product.name) ? ' is-favorite' : ''}`}
                      type="button"
                      aria-label={
                        favorites.includes(product.name)
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={favorites.includes(product.name)}
                      onClick={() => toggleFavorite(product.name)}
                    >
                      <Icon name="heart" />
                    </button>
                  </div>
                  <div className="catalog-product-title">
                    <h2>{product.name}</h2>
                    <span aria-label={`Rated ${product.rating} out of 5`}>
                      ★ {product.rating}
                    </span>
                  </div>
                  <p className="catalog-product-category">{product.category}</p>
                  <p className="catalog-product-price">
                    <span className={product.originalPrice ? 'sale-price' : ''}>
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <del>${product.originalPrice}</del>
                    )}
                  </p>
                  <button
                    className="catalog-add-button"
                    type="button"
                    onClick={onAddToBag}
                  >
                    Add to bag
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-products">
              No products match these filters. Try adjusting your selection.
            </p>
          )}

          <nav className="pagination" aria-label="Catalog pages">
            <button
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              type="button"
            >
              ‹
            </button>
            {[1, 2, 3].map((pageNumber) => (
              <button
                aria-current={page === pageNumber ? 'page' : undefined}
                className={page === pageNumber ? 'current-page' : ''}
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                type="button"
              >
                {pageNumber}
              </button>
            ))}
            <span>…</span>
            <button
              aria-current={page === 8 ? 'page' : undefined}
              className={page === 8 ? 'current-page' : ''}
              onClick={() => setPage(8)}
              type="button"
            >
              8
            </button>
            <button
              aria-label="Next page"
              disabled={page === 8}
              onClick={() => setPage((current) => Math.min(8, current + 1))}
              type="button"
            >
              ›
            </button>
          </nav>
        </section>
      </div>
    </main>
  )
}

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('fashionhub-cart')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        if (Array.isArray(parsedCart)) return parsedCart
      } catch {
        return initialCart
      }
    }
    return initialCart
  })
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('fashionhub-wishlist')
    if (savedWishlist) {
      try {
        const parsedWishlist = JSON.parse(savedWishlist)
        if (Array.isArray(parsedWishlist)) return parsedWishlist
      } catch {
        return initialWishlist
      }
    }
    return initialWishlist
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const isAccessoriesPage = path === '/accessories'
  const isProductPage = path.startsWith('/product/')
  const isCartPage = path === '/cart'
  const isCheckoutPage = path === '/checkout'
  const isConfirmationPage = path === '/order-confirmation'
  const isAboutPage = path === '/about'
  const isContactPage = path === '/contact'
  const isWishlistPage = path === '/wishlist'
  const isLoginPage = path === '/login'
  const isRegisterPage = path === '/register'
  const isShoppingPage =
    isProductPage ||
    isCartPage ||
    isCheckoutPage ||
    isConfirmationPage ||
    isAboutPage ||
    isContactPage ||
    isWishlistPage ||
    isLoginPage ||
    isRegisterPage
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)

  useEffect(() => {
    localStorage.setItem('fashionhub-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('fashionhub-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  function addToBag(product) {
    setCart((items) => {
      const existingItem = items.find((item) => item.id === product.id)
      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item,
        )
      }
      return [...items, product]
    })
  }

  function updateCartQuantity(id, quantity) {
    setCart((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    )
  }

  function removeFromCart(id) {
    setCart((items) => items.filter((item) => item.id !== id))
  }

  function removeFromWishlist(id) {
    setWishlist((items) => items.filter((item) => item.id !== id))
  }

  function completeOrder() {
    localStorage.setItem(
      'fashionhub-order',
      `#FH-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
    )
    localStorage.setItem('fashionhub-cart', '[]')
    setCart([])
  }

  return (
    <div className={`storefront${isAccessoriesPage ? ' catalog-storefront' : ''}${isShoppingPage ? ' shopping-storefront' : ''}`}>
      {!isAccessoriesPage && !isShoppingPage && (
        <div className="announcement">
          Complimentary shipping on all orders over $150
        </div>
      )}

      <header className="site-header">
        <a className="wordmark" href="/" aria-label="FashionHub home">
          Fashion<span>Hub</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="/#new-arrivals" onClick={() => setMenuOpen(false)}>
            New
          </a>
          <a href="/#categories" onClick={() => setMenuOpen(false)}>
            Women
          </a>
          <a href="/#categories" onClick={() => setMenuOpen(false)}>
            Men
          </a>
          <a
            className={isAccessoriesPage ? 'active' : ''}
            href="/accessories"
            onClick={() => setMenuOpen(false)}
          >
            Accessories
          </a>
          <a
            className={isAboutPage ? 'active' : ''}
            href="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            className={isContactPage ? 'active' : ''}
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button search-toggle"
            aria-label={searchOpen ? 'Close search' : 'Search'}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Icon name="search" />
          </button>
          <a
            className={`icon-button${isWishlistPage ? ' is-active' : ''}`}
            href="/wishlist"
            aria-label="Wishlist"
          >
            <Icon name="heart" />
          </a>
          <a className="icon-button account-button" href="/login" aria-label="Account">
            <Icon name="user" />
          </a>
          <a
            className="icon-button bag-button"
            aria-label={`Shopping bag, ${cartCount} items`}
            href="/cart"
          >
            <Icon name="bag" />
            <span className="bag-count">{cartCount}</span>
          </a>
        </div>
      </header>

      {searchOpen && (
        <form className="search-panel" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="site-search">Search FashionHub</label>
          <input id="site-search" type="search" placeholder="Try “linen shirt”" autoFocus />
          <button type="submit">Search</button>
        </form>
      )}

      {isProductPage ? (
        <ProductDetailPage onAddToBag={addToBag} />
      ) : isAboutPage ? (
        <AboutPage />
      ) : isContactPage ? (
        <ContactPage />
      ) : isWishlistPage ? (
        <WishlistPage
          wishlist={wishlist}
          onRemove={removeFromWishlist}
          onAddToBag={addToBag}
        />
      ) : isLoginPage ? (
        <AccountPage mode="login" />
      ) : isRegisterPage ? (
        <AccountPage mode="register" />
      ) : isCartPage ? (
        <CartPage
          cart={cart}
          onQuantityChange={updateCartQuantity}
          onRemove={removeFromCart}
        />
      ) : isCheckoutPage ? (
        <CheckoutPage cart={cart} onComplete={completeOrder} />
      ) : isConfirmationPage ? (
        <ConfirmationPage />
      ) : isAccessoriesPage ? (
        <div id="catalog-top">
          <AccessoriesPage
            onAddToBag={(product) =>
              addToBag({
                id: product.name.toLowerCase().replaceAll(' ', '-'),
                name: product.name,
                category: product.category,
                price: product.price,
                quantity: 1,
                image: product.image,
              })
            }
          />
        </div>
      ) : (
      <main id="home">
        <section className="hero">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2400&q=90"
            alt="Model wearing the latest summer collection"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow">The summer edit</p>
            <h1>New Summer Collection</h1>
            <p className="hero-description">
              Discover the feel of easy fashion. Light, airy styles made for
              the modern era.
            </p>
            <a className="button button-dark" href="#new-arrivals">
              Shop now
            </a>
          </div>
          <span className="hero-index">01 / 04</span>
        </section>

        <section className="content-section categories-section" id="categories">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Find your fit</p>
              <h2>Shop by Category</h2>
            </div>
            <a className="text-link" href="#featured">
              Explore all <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a
                className={`category-card ${category.className}`}
                href={category.name === 'Accessories' ? '/accessories' : '#featured'}
                key={category.name}
              >
                <img src={category.image} alt="" loading="lazy" />
                <span className="category-overlay" />
                <span className="category-name">{category.name}</span>
                <span className="category-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="content-section products-section" id="featured">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Considered essentials</p>
              <h2>Featured Products</h2>
            </div>
            <a className="text-link" href="#new-arrivals">
              View all <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="product-grid" id="new-arrivals">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <a className="product-image-wrap" href="/product/structured-wool-coat">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="product-tag">New in</span>
                </a>
                <div className="product-details">
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="product-bottom">
                    <span className="product-price">{product.price}</span>
                    <button
                      className="add-button"
                      type="button"
                      onClick={() => (window.location.href = '/product/structured-wool-coat')}
                    >
                      Add to bag <span aria-hidden="true">+</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-strip" id="story">
          <p className="eyebrow">Made to be worn</p>
          <p>Thoughtful pieces. Better materials. A little more you.</p>
          <a className="text-link" href="#footer">
            Our story <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      )}

      <footer className="site-footer" id="footer">
        <div className="footer-brand">
          <a className="wordmark" href="/">
            Fashion<span>Hub</span>
          </a>
          <p>
            {isAccessoriesPage || isAboutPage || isContactPage || isWishlistPage ? (
              'High-fashion utility for the modern era.'
            ) : (
              <>
                Modern fashion for the modern era.
                <br />
                Thoughtful essentials, made to last.
              </>
            )}
          </p>
          <span className="copyright">
            © {isAccessoriesPage || isAboutPage || isContactPage || isWishlistPage ? '2024' : '2025'} FashionHub. All rights reserved.
            {isAccessoriesPage && ' High-fashion utility for the modern era.'}
          </span>
        </div>
        {isAccessoriesPage || isShoppingPage ? (
          <nav className="catalog-footer-links" aria-label="Footer">
            {!isLoginPage && !isRegisterPage && (
              <>
                {(isAccessoriesPage || isAboutPage || isContactPage) && (
                  <a href="/about">Sustainability</a>
                )}
                <a href="/product/structured-wool-coat#size-guide">Size Guide</a>
                <a href="/contact">Shipping &amp; Returns</a>
                <a href="/contact">Privacy Policy</a>
                <a href="/contact">Terms of Service</a>
                <a href="/contact">FAQ</a>
              </>
            )}
          </nav>
        ) : (
          <>
            <div className="footer-column">
              <h2>Support</h2>
              <a href="#footer">FAQ</a>
              <a href="#footer">Shipping &amp; Returns</a>
              <a href="#footer">Size Guide</a>
            </div>
            <div className="footer-column">
              <h2>About</h2>
              <a href="#story">Our story</a>
              <a href="#story">Sustainability</a>
              <a href="#footer">Careers</a>
            </div>
            <div className="footer-column">
              <h2>Connect</h2>
              <a href="mailto:hello@fashionhub.example">Email us</a>
              <a href="#footer">Instagram</a>
              <a href="#footer">Pinterest</a>
            </div>
          </>
        )}
      </footer>
    </div>
  )
}

export default App
