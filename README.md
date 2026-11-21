# Recipe Finder

Type the ingredients you have on hand and see which recipes you can cook. Built with plain HTML, CSS, and JavaScript. No build step, no dependencies, no API key.

## Features

- Add ingredients one at a time or as a list: `egg, rice, garlic`
- Autocomplete suggestions from the recipe data
- Recipes ranked by fewest missing ingredients
- Shows exactly what you're missing for each recipe
- Option to assume you have salt, pepper, oil, and water
- "Only show recipes I can make now" filter
- Ingredients saved in your browser (`localStorage`)
- Light and dark mode follow your system setting

## How matching works

- Ingredient names are normalized, so `eggs`, `Egg`, and `egg` all match
- A match also works when one name is a whole word in the other (`chicken breast` matches `chicken`)
- Recipes are sorted by number of missing ingredients, then by the share you already have

## Run it

Open `index.html` in your browser.

## Project structure

```
recipe-finder/
├── index.html
├── style.css
├── recipes.js   # recipe data, add your own here
├── script.js    # matching, ranking, rendering
└── README.md
```

## Add a recipe

Add an object to the `RECIPES` array in `recipes.js`:

```js
{
  name: "Garlic toast",
  time: 10,
  ingredients: [["bread", "2 slices"], ["garlic", "1 clove"], ["butter", "1 tbsp"]],
  steps: ["Butter the bread.", "Rub with garlic.", "Toast until golden."],
}
```

## Ideas for next commits

- [ ] Load thousands of recipes from the free TheMealDB API
- [ ] Ingredient substitutions (butter ↔ oil, milk ↔ plant milk)
- [ ] Dietary filters (vegetarian, no pork, and so on)
- [ ] Save favorite recipes
- [ ] Scale servings up and down
- [ ] Deploy with GitHub Pages

## License

MIT
