import React from 'react';

const dishes = [
  { name: 'Classic Burger', sales: 89, img: 'https://img.pikbest.com/wp/202405/delicious-fast-food-3d-render-of-a-burger-cutlet_9843956.jpg!bw700' },
  { name: 'Margherita Pizza', sales: 72, img: 'https://img.freepik.com/free-photo/top-view-pepperoni-pizza-sliced-into-six-slices_141793-2157.jpg' },
  { name: 'Cold Coffee', sales: 65, img: 'https://img.freepik.com/free-photo/front-view-tasty-iced-coffee-with-cinnamon-sticks-dark-surface_140725-28199.jpg' },
  { name: 'Chocolate Cake', sales: 58, img: 'https://img.pikbest.com/ai/illus_our/20230423/c2a7a28d5561fb544179c58670367021.jpg!w700wp' },
];

function PopularDishes() {
  return (
    <div className="popular-dishes card">
      <h4>Popular Dishes Today</h4>
      <div className="dishes-grid">
        {dishes.map((dish, i) => (
          <div key={i} className="dish-item">
            <img src={dish.img} alt={dish.name} />
            <p className="dish-name">{dish.name}</p>
            <p className="sales">{dish.sales} orders</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PopularDishes;