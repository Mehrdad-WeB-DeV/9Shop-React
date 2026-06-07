
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from './Header'
import products from './product'
import './category.css'
import Footer from './Footer'

function Category() {
  const { CategoryName } = useParams()
  const allowedSpecs = CategoryName == 'smartwatch' ? [''] : CategoryName == 'laptop' ? ["cpu", "ram", "storage"] : ["storage", "ram", "display", "battery"];
  const categoryProducts = products.filter(item => item.category === CategoryName)
  const [selectedFilters, setSelectedFilters] = useState({});
  const [OpenFilter, setOpenFilter] = useState(null)
  const filters = {};
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');


  categoryProducts.forEach(product => {

    Object.entries(product.specs || {}).forEach(([key, value]) => {
      if (!filters[key]) {
        filters[key] = [];
      }
      if (!filters[key].includes(value)) {
        filters[key].push(value);
      }

    });

  });

  console.log(filters);

  const handleFilterChange = (filterName, value) => {
    setSelectedFilters(prev => {
      const currentValues = prev[filterName] || [];
      const exists = currentValues.includes(value);
      return {
        ...prev,
        [filterName]: exists
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value]
      };
    });
  };



  const filteredProducts = categoryProducts.filter(product => {

    // فیلترهای checkbox
    const matchesFilters = Object.entries(selectedFilters).every(
      ([filterName, selectedValues]) => {
        if (selectedValues.length === 0) {
          return true;
        }
        return selectedValues.includes(
          product.specs?.[filterName]
        );
      }
    );

    // فیلتر قیمت
    const matchesPrice =
      (!minPrice || product.price >= Number(minPrice)) &&
      (!maxPrice || product.price <= Number(maxPrice));
    return matchesFilters && matchesPrice;
  });

  useEffect(() => {
    setSelectedFilters({});
    setOpenFilter(null);
  }, [CategoryName])

  const toggleFilter = (filterName) => {

    setOpenFilter(prev =>
      prev === filterName ? null : filterName
    );

  };
  return (
    <>
      <Header />

      <div className="viewproducts">

        <div className="filter">
          <h2>فیلتر ها</h2>
          <div className="price-filter">

            <h3>فیلتر براساس قیمت</h3>

            <input
              type="number"
              placeholder="حداقل قیمت"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <p>تا</p>
            <input
              type="number"
              placeholder="حداکثر قیمت"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          {Object.entries(filters).map(([filterName, options]) => (
            <div key={filterName}>
              <div className="filter-header" onClick={() => toggleFilter(filterName)}>
                <h3>{filterName}</h3>
                <span>
                  {OpenFilter === filterName ? "−" : "+"}
                </span>
              </div>

              {OpenFilter === filterName && (
                <div className="filter-options">
                  {options.map(option => (
                    <label key={option}>
                      <input
                        type="checkbox"
                        onChange={() =>
                          handleFilterChange(filterName, option)
                        }
                      />
                      {option}
                    </label>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

        <div className="boxproducts">
          {categoryProducts.length == 0 ?
            <h3 className='non-existent'>محصولی موجود نیست </h3> :
            filteredProducts.map(item => (
              <div key={item.id} className="product-card">

                <Link to={`/category/${CategoryName}/${item.title}`}>
                  <div className="image-wrapper">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <h4 className="product-title">{item.title}</h4>
                </Link>

                <ul className="specs">
                  {Object.entries(item.specs || {})
                    .filter(([key]) => allowedSpecs.includes(key))
                    .map(([key, value]) => (
                      <li key={key}>{value}</li>
                    ))}
                </ul>

                <h5 className="price">
                  {item.price.toLocaleString()} تومان
                </h5>

              </div>
            ))}

        </div>

      </div>
      <Footer />
    </>
  )
}

export default Category
