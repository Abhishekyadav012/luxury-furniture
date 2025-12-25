// src/components/FilterSidebar.js
import React from 'react';

const FilterSidebar = ({ filters, setFilters }) => {
  const categories = ['Living Room', 'Bedroom', 'Dining', 'Office'];
  const materials = ['Walnut', 'Oak', 'Leather', 'Marble', 'Velvet'];
  const colors = ['Ivory', 'Charcoal', 'Walnut', 'Ebony', 'Gold'];

  return (
    <div className="lg:w-64 flex-shrink-0">
      <div className="sticky top-32 space-y-8">
        <div>
          <h3 className="font-playfair text-xl mb-4">Categories</h3>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.category === category.toLowerCase().replace(' ', '-')}
                  onChange={(e) => setFilters({
                    ...filters,
                    category: e.target.checked ? category.toLowerCase().replace(' ', '-') : ''
                  })}
                  className="w-4 h-4 text-gold border-charcoal/30 focus:ring-gold"
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-playfair text-xl mb-4">Price Range</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>${filters.priceRange[0]}</span>
              <span>${filters.priceRange[1]}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={filters.priceRange[1]}
              onChange={(e) => setFilters({
                ...filters,
                priceRange: [filters.priceRange[0], parseInt(e.target.value)]
              })}
              className="w-full h-px bg-charcoal/20 appearance-none [&::-webkit-slider-thumb]:appearance-none 
                       [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 
                       [&::-webkit-slider-thumb]:bg-gold [&::-webkit-slider-thumb]:rounded-full"
            />
          </div>
        </div>

        <div>
          <h3 className="font-playfair text-xl mb-4">Materials</h3>
          <div className="space-y-2">
            {materials.map(material => (
              <label key={material} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.materials.includes(material.toLowerCase())}
                  onChange={(e) => {
                    const newMaterials = e.target.checked
                      ? [...filters.materials, material.toLowerCase()]
                      : filters.materials.filter(m => m !== material.toLowerCase());
                    setFilters({ ...filters, materials: newMaterials });
                  }}
                  className="w-4 h-4 text-gold border-charcoal/30 focus:ring-gold"
                />
                <span>{material}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-playfair text-xl mb-4">Colors</h3>
          <div className="flex flex-wrap gap-2">
            {colors.map(color => (
              <button
                key={color}
                onClick={() => {
                  const newColors = filters.colors.includes(color.toLowerCase())
                    ? filters.colors.filter(c => c !== color.toLowerCase())
                    : [...filters.colors, color.toLowerCase()];
                  setFilters({ ...filters, colors: newColors });
                }}
                className={`w-8 h-8 rounded-full border ${
                  filters.colors.includes(color.toLowerCase())
                    ? 'border-gold ring-2 ring-gold ring-opacity-50'
                    : 'border-charcoal/20'
                }`}
                style={{
                  backgroundColor: color.toLowerCase() === 'ivory' ? '#F9F6F0' :
                                 color.toLowerCase() === 'charcoal' ? '#2C2C2C' :
                                 color.toLowerCase() === 'walnut' ? '#773F1A' :
                                 color.toLowerCase() === 'ebony' ? '#555D50' :
                                 color.toLowerCase() === 'gold' ? '#D4AF37' : color
                }}
                title={color}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => setFilters({
            category: '',
            priceRange: [0, 10000],
            materials: [],
            colors: []
          })}
          className="w-full btn-secondary py-3"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;