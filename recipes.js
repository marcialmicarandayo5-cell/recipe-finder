// Each ingredient is [name, amount]. Add your own recipes to this list.
const STAPLES = ["salt", "pepper", "oil", "water"];

const RECIPES = [
  {
    name: "Scrambled eggs on toast",
    time: 10,
    ingredients: [["egg", "3"], ["bread", "2 slices"], ["butter", "1 tbsp"], ["salt", "to taste"], ["pepper", "to taste"]],
    steps: [
      "Toast the bread and butter it.",
      "Beat the eggs with salt and pepper.",
      "Cook in a pan over low heat, stirring gently, until just set.",
      "Pile onto the toast and serve.",
    ],
  },
  {
    name: "Garlic fried rice",
    time: 15,
    ingredients: [["rice", "2 cups, cooked"], ["egg", "2"], ["garlic", "4 cloves"], ["soy sauce", "1 tbsp"], ["oil", "2 tbsp"], ["salt", "to taste"]],
    steps: [
      "Fry minced garlic in oil until golden.",
      "Push garlic aside, scramble the eggs in the same pan.",
      "Add cold cooked rice and stir-fry for 3 minutes.",
      "Season with soy sauce and salt.",
    ],
  },
  {
    name: "Simple tomato pasta",
    time: 20,
    ingredients: [["pasta", "200 g"], ["tomato", "4"], ["garlic", "2 cloves"], ["oil", "2 tbsp"], ["salt", "to taste"]],
    steps: [
      "Boil the pasta in salted water until tender.",
      "Saute garlic in oil, add chopped tomatoes and simmer 10 minutes.",
      "Toss the drained pasta in the sauce.",
    ],
  },
  {
    name: "Chicken adobo",
    time: 45,
    ingredients: [["chicken", "500 g"], ["soy sauce", "1/4 cup"], ["vinegar", "1/4 cup"], ["garlic", "5 cloves"], ["bay leaf", "2"], ["pepper", "1 tsp"], ["water", "1/2 cup"]],
    steps: [
      "Combine everything in a pot and marinate for 15 minutes if you have time.",
      "Bring to a boil, then simmer covered for 25 minutes.",
      "Uncover and reduce the sauce until slightly thick.",
      "Serve with rice.",
    ],
  },
  {
    name: "Veggie omelette",
    time: 10,
    ingredients: [["egg", "3"], ["onion", "1/2"], ["tomato", "1"], ["oil", "1 tbsp"], ["salt", "to taste"]],
    steps: [
      "Saute chopped onion and tomato in oil for 2 minutes.",
      "Pour in beaten eggs with salt.",
      "Cook until the edges set, fold, and serve.",
    ],
  },
  {
    name: "Fluffy pancakes",
    time: 20,
    ingredients: [["flour", "1 cup"], ["milk", "1 cup"], ["egg", "1"], ["sugar", "2 tbsp"], ["butter", "1 tbsp"]],
    steps: [
      "Whisk flour, sugar, milk, egg, and melted butter until just combined.",
      "Pour small rounds onto a hot lightly oiled pan.",
      "Flip when bubbles form and cook until golden.",
    ],
  },
  {
    name: "Banana oatmeal",
    time: 10,
    ingredients: [["oats", "1 cup"], ["banana", "1"], ["milk", "1 cup"]],
    steps: [
      "Simmer oats and milk for 5 minutes, stirring.",
      "Mash in half the banana while it cooks.",
      "Top with sliced banana.",
    ],
  },
  {
    name: "Creamy potato soup",
    time: 35,
    ingredients: [["potato", "3"], ["onion", "1"], ["garlic", "2 cloves"], ["butter", "2 tbsp"], ["water", "3 cups"], ["salt", "to taste"], ["pepper", "to taste"]],
    steps: [
      "Saute onion and garlic in butter until soft.",
      "Add cubed potatoes and water, simmer 20 minutes.",
      "Mash or blend partly for a creamy texture, then season.",
    ],
  },
  {
    name: "Tuna sandwich",
    time: 5,
    ingredients: [["tuna", "1 can"], ["bread", "4 slices"], ["mayonnaise", "2 tbsp"], ["onion", "1/4"]],
    steps: [
      "Drain the tuna and mix with mayonnaise and chopped onion.",
      "Spread on bread and close the sandwiches.",
    ],
  },
  {
    name: "Cheese quesadilla",
    time: 10,
    ingredients: [["tortilla", "2"], ["cheese", "1 cup, grated"], ["oil", "1 tsp"]],
    steps: [
      "Sprinkle cheese over one tortilla and top with the second.",
      "Cook in a lightly oiled pan 2 minutes per side until crisp.",
      "Cut into wedges.",
    ],
  },
  {
    name: "Egg fried noodles",
    time: 15,
    ingredients: [["noodle", "200 g"], ["egg", "2"], ["garlic", "2 cloves"], ["soy sauce", "2 tbsp"], ["oil", "2 tbsp"]],
    steps: [
      "Cook the noodles and drain.",
      "Fry garlic in oil, scramble in the eggs.",
      "Add noodles and soy sauce, toss over high heat for 2 minutes.",
    ],
  },
  {
    name: "One-pot chicken and rice",
    time: 40,
    ingredients: [["chicken", "400 g"], ["rice", "1 cup"], ["onion", "1"], ["garlic", "3 cloves"], ["water", "2 cups"], ["oil", "1 tbsp"], ["salt", "to taste"], ["pepper", "to taste"]],
    steps: [
      "Brown seasoned chicken pieces in oil, then set aside.",
      "Saute onion and garlic, stir in the rice.",
      "Add water and the chicken, cover and simmer 20 minutes.",
      "Rest 5 minutes before serving.",
    ],
  },
  {
    name: "Garlic butter shrimp",
    time: 10,
    ingredients: [["shrimp", "300 g"], ["garlic", "4 cloves"], ["butter", "3 tbsp"], ["lemon", "1"], ["salt", "to taste"], ["pepper", "to taste"]],
    steps: [
      "Melt butter and fry garlic for 30 seconds.",
      "Add shrimp, salt, and pepper, cook 2 minutes per side.",
      "Finish with a squeeze of lemon.",
    ],
  },
  {
    name: "Tomato and egg stir-fry",
    time: 15,
    ingredients: [["tomato", "3"], ["egg", "3"], ["sugar", "1 tsp"], ["oil", "2 tbsp"], ["salt", "to taste"]],
    steps: [
      "Scramble the eggs in oil until just set, then remove.",
      "Cook wedges of tomato with sugar and salt until saucy.",
      "Return the eggs, toss, and serve over rice.",
    ],
  },
];
