/*
 * Beans N Brewers — menu content.
 * Single source of truth: Assets/Beans_N_Brewers_Cafe_Revised_Editable_Menu.docx
 *
 * Item shape:  { n: name, d?: description, hi?: Hindi name, p: price | [prices],
 *                diet?: 'v' | 'n' | 'e', addon?: true, star?: true (BnB house specials) }
 * Section `cols` labels multi-price items (e.g. Regular / King). When a section mixes
 * single and multi-price items, every multi-price item is labelled individually.
 * Diet marks are only set where the item name or its listed ingredients state it.
 */
(function () {
  'use strict';

  var brand = {
    name: 'Beans N Brewers',
    full: 'Beans N Brewers Cafe',
    instagram: '@beans.n.brewers',
    instagramUrl: 'https://www.instagram.com/beans.n.brewers/',
    address: ['SCO 52-53', 'Model Town Phase - 3', 'Bathinda'],
    mobile: '90699-00055',
    tel: '+919069900055'
  };

  var houseNotes = [
    'All prices are in Indian Rupees (₹).',
    'Minimum preparation time: 30 minutes.',
    'Prices are inclusive of all taxes.'
  ];

  var RK = ['Regular', 'King'];
  var HF = ['Half', 'Full'];
  var RML = ['Regular', 'Medium', 'Large'];

  var chapters = [
    {
      id: 'hot', num: 1, title: 'Hot Brew & Hot Coffee', short: 'Hot Brew',
      sections: [
        {
          id: 'hot-coffee', title: 'Hot Coffee', cols: RK, mixed: true,
          intro: 'We brew freshly roasted 100% Arabica beans sourced from coffee farms in Karnataka, India.',
          items: [
            { n: 'Espresso', d: 'Concentrated coffee brewed under pressure with water', p: 140 },
            { n: 'Americano', d: 'Double shot of espresso with hot water', p: 160 },
            { n: 'Cappuccino', d: 'Espresso with steamed milk and milk foam', p: [150, 200] },
            { n: 'Cafe Latte', d: 'Espresso with hot milk', p: [150, 200] },
            { n: 'Cinnamon Spiced Latte', p: [200, 250] },
            { n: 'Honey Cinnamon Spiced Latte', p: [200, 250] },
            { n: 'French Vanilla Latte', p: [200, 250] },
            { n: 'Hazelnut Latte', p: [200, 250] },
            { n: 'Caramel Latte', p: [200, 250] },
            { n: 'Vanilla Latte', p: [200, 250] },
            { n: 'Irish Latte', p: [200, 250] },
            { n: 'White Chocolate Mocha', p: [200, 250] },
            { n: 'Dark Chocolate Mocha', p: [200, 250] },
            { n: 'Cafe Mocha', p: [200, 250] },
            { n: 'Flat White', p: [200, 250] },
            { n: 'BnB Special Jaggery Latte', hi: 'गुड़ वाली कॉफी', p: [150, 200], star: true },
            { n: 'BnB Special Jaggery Tea', p: [130, 180], star: true },
            { n: 'Hot Chocolate', p: 200 },
            { n: 'White Hot Chocolate', p: 200 }
          ]
        },
        {
          id: 'chai-latte', title: 'Chai Latte',
          items: [
            { n: 'Vanilla Chai Latte', p: 200 },
            { n: 'Cinnamon Spiced Chai Latte', p: 200 },
            { n: 'Vanilla Cinnamon Chai Latte', p: 200 }
          ]
        }
      ]
    },
    {
      id: 'iced', num: 2, title: 'Iced Brew & Cold Coffee', short: 'Iced Brew',
      sections: [
        {
          id: 'iced-brew', title: 'Iced Brew & Cold Coffee',
          intro: 'All cold coffees, shakes and smoothies are ice-cream based. No frappe powder or additives are used.',
          items: [
            { n: 'Iced Americano (Black Coffee)', d: 'Double shot of espresso with cold water and ice', p: 180 },
            { n: 'Iced Mocha', d: 'Double shot of espresso with cold milk and melted chocolate', p: 200 },
            { n: 'Iced Latte', d: 'Double shot of espresso with cold milk', p: 200 },
            { n: 'Dark Chocolate Iced Mocha', p: 250 },
            { n: 'White Chocolate Iced Mocha', p: 250 },
            { n: 'Cafe Frappe', p: 250 },
            { n: 'Cafe Frappe Cookie Crumble', p: 250 },
            { n: 'Vanilla Frappe', p: 250 },
            { n: 'Hazelnut Frappe', p: 250 },
            { n: 'Caramel Frappe', p: 250 },
            { n: 'Affogato', d: 'Double shot of espresso with two scoops of vanilla ice cream', p: 250 },
            { n: 'BnB Frappe', d: 'Four scoops of vanilla ice cream with a double espresso shot', p: 280, star: true },
            { n: 'Choco Frappe', p: 280 },
            { n: 'Cafe Mocha Cookie Crumble', p: 280 }
          ]
        },
        {
          id: 'iced-chai', title: 'Iced Chai Latte',
          items: [
            { n: 'Vanilla Iced Chai Latte', p: 250 },
            { n: 'Cinnamon Iced Chai Latte', p: 250 }
          ]
        },
        {
          id: 'cold-brew', title: 'Cold Brew', cols: RK, mixed: true,
          items: [
            { n: 'Cold Brew Coffee', d: 'Steeped overnight; low-acidity', p: [170, 500] },
            { n: 'Red Bull Wings', d: 'Red Bull with a filtered double shot of espresso', p: 300 }
          ]
        },
        {
          id: 'iced-tea', title: 'Iced Tea',
          items: [
            { n: 'Lemon Iced Tea', p: 150 },
            { n: 'Peach Iced Tea', p: 150 }
          ]
        }
      ]
    },
    {
      id: 'shakes', num: 3, title: 'Shakes, Desserts, Protein Shakes & Smoothies', short: 'Shakes & Desserts',
      sections: [
        {
          id: 'shakes', title: 'Shakes',
          items: [
            { n: 'Lotus Biscoff Shake', p: 250 },
            { n: 'Chocolate Shake', p: 140 },
            { n: 'Butterscotch Shake', p: 140 },
            { n: 'Vanilla Shake', p: 140 },
            { n: 'Strawberry Shake', p: 140 },
            { n: 'Blackcurrant Blast', p: 140 },
            { n: 'Snickers Shake', p: 170 },
            { n: 'Oreo Shake', p: 170 },
            { n: 'Brownie Blast Shake', p: 170 },
            { n: 'Kit Kat Shake', p: 170 },
            { n: 'Bubble Gum Shake', p: 170 },
            { n: 'Dark Chocolate Shake', p: 170 },
            { n: 'Blueberry Shake', p: 170 },
            { n: 'Pina Colada Shake', p: 170 },
            { n: 'Red Velvet Shake', p: 170 },
            { n: 'Blue Cotton Candy Shake', p: 170 },
            { n: 'Cookie Crumble Shake', p: 170 },
            { n: 'Ice Cream Scoop', p: 50, addon: true }
          ]
        },
        {
          id: 'desserts', title: 'Desserts',
          items: [
            { n: 'Walnut Brownie', p: 120 },
            { n: 'Walnut Brownie with Hot Chocolate and Vanilla Ice Cream', p: 170 },
            { n: 'Nutella Waffle', d: 'Served with vanilla ice cream and maple syrup', p: 250 },
            { n: 'Blueberry Waffle', d: 'Served with vanilla ice cream and maple syrup', p: 250 }
          ]
        },
        {
          id: 'protein', title: 'Protein Shakes',
          items: [
            { n: 'Loaded Protein Shake', d: 'Banana, honey, peanut butter and protein', p: 250 },
            { n: 'Simple Protein Shake', d: 'Prepared with water or milk', p: 200 }
          ]
        },
        {
          id: 'smoothies', title: 'Smoothies',
          items: [
            { n: 'Mango Smoothie', p: 170 },
            { n: 'Banana Peanut Butter Smoothie', p: 170 },
            { n: 'Avocado Honey Smoothie', p: 250 }
          ]
        }
      ]
    },
    {
      id: 'chinese', num: 4, title: 'Chinese Starters', short: 'Chinese Starters',
      sections: [
        {
          id: 'chinese-starters', title: 'Chinese Starters',
          intro: 'Freshly prepared and served hot. Served with spicy house dip.',
          items: [
            { n: 'Steam Momos', p: 100 },
            { n: 'Paneer Steam Momos', p: 120, diet: 'v' },
            { n: 'Paneer Fried Momos', p: 150, diet: 'v' },
            { n: 'KFC Momos', p: 130 },
            { n: 'Spring Roll', p: 120 },
            { n: 'Veg Spring Roll', p: 150, diet: 'v' }
          ]
        }
      ]
    },
    {
      id: 'sandwiches', num: 5, title: 'Sandwiches, Grilled Subs & Burgers', short: 'Sandwiches & Burgers',
      sections: [
        {
          id: 'sandwiches', title: 'Sandwiches', cols: HF,
          intro: 'Our bread is baked in-house. Sandwiches are grilled and stuffed with onion, capsicum, cheese, lettuce, Italian herbs and house sauces. Bread options: brown or white.',
          items: [
            { n: 'Veg Sandwich', p: [140, 200], diet: 'v' },
            { n: 'Paneer Sandwich', p: [170, 250], diet: 'v' },
            { n: 'Chicken Sandwich', p: [170, 250], diet: 'n' },
            { n: 'Chicken Seekh Sandwich', p: [180, 280], diet: 'n' },
            { n: 'Smoked Chicken Sandwich', d: 'Grilled smoked chicken breast', p: [180, 280], diet: 'n' },
            { n: 'Peppa Paneer Sandwich', d: 'Red paprika and paneer', p: [180, 280], diet: 'v' },
            { n: 'Peppa Chicken Sandwich', d: 'Red paprika and chicken', p: [180, 280], diet: 'n' },
            { n: 'BnB Special Sandwich', d: 'Broccoli, black olives and jalapeños; white or brown bread', p: [180, 280], diet: 'v', star: true }
          ],
          addons: {
            title: 'Sandwich add-ons', cols: HF,
            items: [
              { n: 'Paneer', p: [30, 50] },
              { n: 'Chicken', p: [40, 80] },
              { n: 'Smoked Chicken', p: [50, 100] },
              { n: 'Avocado', p: [50, 100] }
            ]
          }
        },
        {
          id: 'subs', title: 'Grilled Subs',
          items: [
            { n: 'Veg Sub', p: 150, diet: 'v' },
            { n: 'Potato Sub', p: 170, diet: 'v' },
            { n: 'Paneer Sub', p: 180, diet: 'v' },
            { n: 'Chicken Sub', p: 210, diet: 'n' },
            { n: 'Avocado Sub', p: 230, diet: 'v' },
            { n: 'Chicken Seekh Sub', p: 230, diet: 'n' },
            { n: 'Smoked Chicken Sub', d: 'Grilled smoked chicken breast', p: 230, diet: 'n' }
          ],
          addons: {
            title: 'Sub add-ons',
            items: [
              { n: 'Paneer', p: 50 }, { n: 'Egg', p: 50 }, { n: 'Chicken', p: 50 },
              { n: 'Smoked Chicken', p: 50 }, { n: 'Chicken Seekh', p: 50 }, { n: 'Avocado', p: 100 }
            ]
          }
        },
        {
          id: 'burgers', title: 'Burgers',
          items: [
            { n: 'Potato Burger', p: 80, diet: 'v' },
            { n: 'Egg Burger', p: 100, diet: 'e' },
            { n: 'Paneer Burger', p: 100, diet: 'v' },
            { n: 'Chicken Burger', p: 100, diet: 'n' },
            { n: 'Smoked Chicken Burger', d: 'Grilled smoked chicken breast', p: 150, diet: 'n' },
            { n: 'Crunchy Chicken Burger', p: 149, diet: 'n' },
            { n: 'Tandoori Chicken Burger', p: 169, diet: 'n' },
            { n: 'Cheese Crunchy Chicken Burger', p: 189, diet: 'n' }
          ]
        }
      ]
    },
    {
      id: 'pasta', num: 6, title: 'Pasta & Garlic Bread', short: 'Pasta & Garlic Bread',
      sections: [
        {
          id: 'pasta', title: 'Pasta',
          intro: 'Italian pasta cooked and served with vegetables including red and yellow bell peppers, black olives, baby corn, mushrooms, capsicum and broccoli, with Italian herbs and olive oil.',
          items: [
            { n: 'Veg Pasta', p: 230, diet: 'v' },
            { n: 'Chicken Pasta', p: 280, diet: 'n' },
            { n: 'Smoked Chicken Pasta', d: 'Grilled smoked chicken breast', p: 320, diet: 'n' }
          ],
          note: 'Sauce options: Red, White or Mix.'
        },
        {
          id: 'garlic-bread', title: 'Garlic Bread',
          items: [
            { n: 'Classic Cheese Margherita', d: 'Six slices', p: 160, diet: 'v' },
            { n: 'Garlic Bread Exotica', d: 'Jalapeños and black olives (six slices)', p: 190, diet: 'v' },
            { n: 'Chicken Garlic Bread', d: 'Six slices', p: 220, diet: 'n' },
            { n: 'Chicken Exotica Garlic Bread', d: 'Jalapeños and black olives (six slices)', p: 260, diet: 'n' },
            { n: 'Peppa Paneer Garlic Bread', d: 'Red paprika and paneer (six slices)', p: 240, diet: 'v' },
            { n: 'Peppa Chicken Garlic Bread', d: 'Red paprika and chicken (six slices)', p: 260, diet: 'n' },
            { n: 'Veg Garlic Bread', p: 159, diet: 'v' },
            { n: 'Veg Stuffed Garlic Bread', p: 159, diet: 'v' },
            { n: 'Paneer Stuffed Garlic Bread', p: 179, diet: 'v' }
          ]
        }
      ]
    },
    {
      id: 'salads', num: 7, title: 'Salads & Snacks', short: 'Salads & Snacks',
      sections: [
        {
          id: 'salads', title: 'Salads',
          intro: 'Freshly chopped vegetables: lettuce, onion, red and yellow bell peppers, capsicum, black olives, jalapeños, cucumber, tomato and broccoli.',
          items: [
            { n: 'Veg Salad', p: 200, diet: 'v' },
            { n: 'Paneer Salad', p: 250, diet: 'v' },
            { n: 'Chicken Salad', p: 250, diet: 'n' },
            { n: 'Avocado Salad', p: 270, diet: 'v' },
            { n: 'Chicken Seekh Salad', p: 270, diet: 'n' },
            { n: 'Smoked Chicken Salad', d: 'Grilled smoked chicken breast', p: 270, diet: 'n' }
          ],
          addons: {
            title: 'Salad add-ons',
            items: [
              { n: 'Paneer', p: 50 }, { n: 'Chicken', p: 50 }, { n: 'Smoked Chicken', p: 100 },
              { n: 'Chicken Seekh', p: 100 }, { n: 'Avocado', p: 100 }
            ],
            note: 'Salad dressing is subject to availability.'
          }
        },
        {
          id: 'snacks', title: 'Snacks',
          items: [
            { n: 'French Fries', p: 120, diet: 'v' },
            { n: 'Veg Nuggets', p: 140, diet: 'v' },
            { n: 'Chicken Nuggets', p: 170, diet: 'n' },
            { n: 'Potato Wedges', p: 200, diet: 'v' },
            { n: 'Loaded Fries', p: 200 },
            { n: 'Dip Sauce', p: 30, addon: true }
          ]
        },
        {
          id: 'chicken-starters', title: 'Chicken Starters',
          items: [
            { n: 'Chicken Popcorn (Half)', p: 119, diet: 'n' },
            { n: 'Chicken Popcorn (Full)', p: 189, diet: 'n' },
            { n: 'Chicken Wings (4 pcs)', p: 149, diet: 'n' },
            { n: 'Chicken Strips with Dip (3 pcs)', p: 149, diet: 'n' },
            { n: 'Chicken Leg Piece (1 pc)', p: 99, diet: 'n' }
          ]
        },
        {
          id: 'zingy', title: 'Zingy Parcel',
          items: [
            { n: 'Veg Zingy Parcel', p: 109, diet: 'v' },
            { n: 'Paneer Zingy Parcel', p: 139, diet: 'v' },
            { n: 'Chicken Zingy Parcel', p: 159, diet: 'n' }
          ]
        }
      ]
    },
    {
      id: 'pizza', num: 8, title: 'Pizza', short: 'Pizza',
      intro: 'Hand-toasted, crispy pizzas prepared in a stone pizza oven, with olive oil and a mozzarella, cheddar and gouda cheese blend.',
      sections: [
        {
          id: 'pizza-classic', title: 'Classic & Signature Pizzas', cols: RML,
          items: [
            { n: 'Classic Cheese Margherita', d: 'Mozzarella, cheddar and gouda', p: [150, 270, 390], diet: 'v' },
            { n: 'Veg Pizza', d: 'Any two vegetarian toppings', p: [170, 300, 450], diet: 'v' },
            { n: 'Non-Veg Pizza', d: 'Any two vegetarian toppings and one non-vegetarian topping', p: [200, 370, 520], diet: 'n' },
            { n: 'BnB Special Mix Saute Veg Pizza', p: [250, 520, 620], diet: 'v', star: true },
            { n: 'All Chicken Pizza', p: [300, 570, 670], diet: 'n' },
            { n: 'BnB Special Mix Saute Non-Veg Pizza', p: [300, 570, 670], diet: 'n', star: true }
          ]
        },
        {
          id: 'pizza-veg', title: 'Additional Vegetarian Pizzas', cols: RML,
          items: [
            { n: 'Tandoori Paneer Pizza', p: [219, 399, 579], diet: 'v' },
            { n: 'Farm House Pizza', p: [199, 369, 529], diet: 'v' },
            { n: 'Veggie Paradise Pizza', p: [219, 399, 579], diet: 'v' }
          ]
        },
        {
          id: 'pizza-toppings', title: 'Toppings & Extras', cols: RML,
          items: [
            { n: 'Vegetarian toppings', d: 'Onion, capsicum, tomato, sweet corn, jalapeños, red paprika, red bell pepper, yellow bell pepper, baby corn, black olives, mushroom, paneer, pineapple and broccoli', p: [20, 40, 60], diet: 'v' },
            { n: 'Non-vegetarian toppings', d: 'Spicy chicken, chicken seekh', p: [40, 60, 120], diet: 'n' },
            { n: 'Extra Cheese', p: [40, 60, 120], diet: 'v' }
          ],
          addons: {
            title: 'Crust options', cols: RML,
            items: [
              { n: 'Extra Thin', p: [20, 30, 40] },
              { n: 'Cheese burst', p: [50, 80, 110] }
            ]
          }
        }
      ]
    },
    {
      id: 'wraps', num: 9, title: 'Wraps, Rolls & Maggi', short: 'Wraps, Rolls & Maggi',
      sections: [
        {
          id: 'wraps', title: 'Wraps & Rolls',
          intro: 'Mexican tortilla wraps, grilled or toasted, and stuffed with onion, capsicum, lettuce and house sauces.',
          items: [
            { n: 'Veg Wrap', p: 150, diet: 'v' },
            { n: 'Potato Wrap', p: 170, diet: 'v' },
            { n: 'Paneer Wrap', p: 180, diet: 'v' },
            { n: 'Egg Wrap', p: 180, diet: 'e' },
            { n: 'Chicken Wrap', p: 180, diet: 'n' },
            { n: 'Chicken Seekh Wrap', p: 200, diet: 'n' },
            { n: 'Smoked Chicken Wrap', d: 'Grilled smoked chicken breast', p: 200, diet: 'n' },
            { n: 'Egg Roll', p: 180, diet: 'e' },
            { n: 'Chicken Egg Roll', p: 200, diet: 'n' },
            { n: 'Smoked Chicken Egg Roll', d: 'Grilled smoked chicken breast', p: 220, diet: 'n' },
            { n: 'Chicken Seekh Egg Roll', p: 220, diet: 'n' }
          ]
        },
        {
          id: 'maggi', title: 'Maggi',
          items: [
            { n: 'Masala Maggi', d: '2 bricks', p: 100, diet: 'v' },
            { n: 'Vegetable Maggi', d: '2 bricks', p: 120, diet: 'v' },
            { n: 'Herbs & Cheese Maggi', d: '2 bricks', p: 150, diet: 'v' },
            { n: 'Sweet Corn & Onion Maggi', d: '2 bricks', p: 150, diet: 'v' }
          ]
        }
      ]
    },
    {
      id: 'mocktails', num: 10, title: 'Mocktails, Lemonades & Pulpy Lemonades', short: 'Mocktails & Lemonades',
      sections: [
        {
          id: 'mocktails', title: 'Mocktails & Lemonades',
          items: [
            { n: 'Masala Lemonade', p: 120 },
            { n: 'Virgin Mojito', p: 150 },
            { n: 'Ginger Mojito', p: 150 },
            { n: 'Green Apple Mojito', p: 150 },
            { n: 'Watermelon Mojito', p: 150 },
            { n: 'Cucumber Mojito', p: 150 },
            { n: 'Watermelon Cucumber Mojito', p: 150 },
            { n: 'Mango Mojito', p: 150 },
            { n: 'Strawberry Mojito', p: 150 },
            { n: 'Blackcurrant Mojito', p: 150 },
            { n: 'Kiwi Mojito', p: 150 },
            { n: 'Pina Colada Mojito', p: 150 },
            { n: 'Cool Blue', p: 150 },
            { n: 'Spicy Mango', p: 150 }
          ]
        },
        {
          id: 'pulpy', title: 'Pulpy Lemonades',
          intro: 'Made with basil seeds, chia seeds and tragacanth gum (gond katira), in your favourite flavours.',
          items: [
            { n: 'Watermelon Pulpy Lemonade', p: 150 },
            { n: 'Green Apple Pulpy Lemonade', p: 150 },
            { n: 'Cool Blue Pulpy Lemonade', p: 150 },
            { n: 'Mango Pulpy Lemonade', p: 150 },
            { n: 'Strawberry Pulpy Lemonade', p: 150 },
            { n: 'Blackcurrant Pulpy Lemonade', p: 150 },
            { n: 'Spicy Mango Pulpy Lemonade', p: 150 }
          ]
        }
      ]
    },
    {
      id: 'mac', num: 11, title: 'Mac & Cheese and Rice Bowls', short: 'Mac & Cheese, Rice Bowls',
      sections: [
        {
          id: 'mac-cheese', title: 'Mac & Cheese',
          items: [
            { n: 'Classic Mac & Cheese', p: 170, diet: 'v' },
            { n: 'Chicken Mac & Cheese', p: 220, diet: 'n' },
            { n: 'Smoked Chicken & Cheese', d: 'Grilled smoked chicken breast', p: 270, diet: 'n' },
            { n: 'Peppa Paneer Mac & Cheese', d: 'Red paprika and paneer', p: 220, diet: 'v' },
            { n: 'Peppa Chicken Mac & Cheese', d: 'Red paprika and chicken', p: 270, diet: 'n' }
          ]
        },
        {
          id: 'rice-bowls', title: 'Rice Bowls',
          intro: 'Steamed rice layered with hot butter gravy and topped with vegetables and herbs.',
          items: [
            { n: 'Veg Rice Bowl', p: 170, diet: 'v' },
            { n: 'Paneer Rice Bowl', p: 220, diet: 'v' },
            { n: 'Chicken Rice Bowl', p: 220, diet: 'n' },
            { n: 'Smoked Chicken Rice Bowl', d: 'Grilled smoked chicken breast', p: 270, diet: 'n' },
            { n: 'Butter Chicken Rice Bowl', p: 270, diet: 'n' },
            { n: 'Butter Paneer Rice Bowl', p: 270, diet: 'v' }
          ]
        }
      ]
    },
    {
      id: 'breakfast', num: 12, title: 'All-Day Breakfast', short: 'All-Day Breakfast',
      sections: [
        {
          id: 'omelettes', title: 'Omelettes',
          intro: 'Omelettes are made to order and served with four slices of fresh or toasted white or brown bread, butter, hash brown and salad.',
          items: [
            { n: 'BnB Special Italian Omelette', d: 'Italian herbs, cheese, onion, tomato, mushroom, garlic, black olives, jalapeño, red and yellow bell peppers', p: 250, diet: 'e', star: true },
            { n: 'American Cheese Omelette', d: 'Eggs with salt, black pepper and cheese', p: 250, diet: 'e' },
            { n: 'Indian Masala Omelette', d: 'Capsicum, tomato, onion, mushroom and cheese', p: 250, diet: 'e' }
          ],
          addons: {
            title: 'Omelette add-ons',
            items: [
              { n: 'Smoked Chicken', p: 50 }, { n: 'Mutton', p: 100 }, { n: 'Chicken Seekh', p: 50 },
              { n: 'Avocado', p: 100 }, { n: 'Sausage', p: 100 }
            ]
          }
        }
      ]
    }
  ];

  window.BNB_MENU = { brand: brand, houseNotes: houseNotes, chapters: chapters };
})();
