import React, { useState } from "react";

const ProductSection = ({ property, index }) => {
  const [selected, setSelected] = useState("");
  const handleSelect = name => {
    if (name === selected) {
      setSelected("");
      return;
    }
    setSelected(name);
  };

  return (
    <div key={`${property.name}${index}`} className="w-full">
      <h2 className="text-sm font-medium text-gray-900 mb-3 uppercase tracking-wide">
        {property.name}
      </h2>

      <div className="flex flex-wrap gap-3">
        {property.children.map((child, childIndex) => {
          return (
            <ProductDiv
              childIndex={childIndex}
              child={child}
              key={`${child.name}${childIndex}`}
              handleClick={val => handleSelect(val)}
              selected={selected}
            />
          );
        })}
      </div>
    </div>
  );
};
const ProductDiv = ({ childIndex, child, handleClick, selected }) => {
  return (
    <div
      key={`${child.name}${childIndex}`}
      className={`
        
                    cursor-pointer
                    min-w-[48px] h-10 px-4
                    flex items-center justify-center
                    text-sm font-medium 
                    border border-gray-200 rounded-md
                    transition-all duration-200
                    hover:border-gray-900 hover:shadow-sm
                    active:scale-95 ${selected === child.name ? "text-white bg-primary" : "bg-white text-gray-700"}
                  `}
      onClick={() => handleClick(child.name)}
    >
      {child.name}
    </div>
  );
};
const ProductProperties = ({ currentProperties }) => {
  return (
    <div className="flex flex-col gap-6">
      {" "}
      {currentProperties?.length &&
        currentProperties.map((property, index) => {
          return (
            <ProductSection
              property={property}
              index={index}
              key={`${property.name}${index}`}
            />
          );
        })}
    </div>
  );
};

export default ProductProperties;
