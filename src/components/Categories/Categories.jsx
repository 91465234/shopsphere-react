import CategoryCard from '../CategoryCard/CategoryCard'
import './Categories.css'

import {
  FaLaptop,
  FaShoppingBag,
  FaHome,
  FaSpa,
} from 'react-icons/fa';

const Categories = () => {
  const categories = [
    {title:'Electronics', icon:<FaLaptop/>},
    {title:'Fashion', icon:<FaShoppingBag/>},
    {title:'Home', icon:<FaHome/>},
    {title:'Beauty', icon:<FaSpa/>}

  ]
  return (
    <section className="categories">
      <h2 className="categories-title">Shop by Category</h2>
      <div className="categories-grid">
        {categories.map((category)=>(
          <CategoryCard key={category.title} title={category.title} icon={category.icon}/>
        ))}
      </div>
    </section>
  )
}

export default Categories
