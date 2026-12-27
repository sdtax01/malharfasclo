import { Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { categories } from './data/products'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { CategoryPage, ComingSoon, ProductsHub } from './pages/Products'

const NotFound = () => (
  <div className="wrap section text-center"><h1>Page not found</h1><p className="lede mx-auto mt-4">This address does not match a page on our site.</p><Link to="/" className="btn btn-primary mt-8">Go to home</Link></div>
)

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<ProductsHub />} />
        {categories.map((c) => <Route key={c.id} path={`/products/${c.id}`} element={<CategoryPage key={c.id} id={c.id} />} />)}
        <Route path="/products/coming-soon" element={<ComingSoon />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
