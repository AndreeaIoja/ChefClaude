import { useState, useRef ,useEffect} from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsList from "./IngredientsList";
import getRecipeFromMistral from "../src/ai.js";

export default function Main()
{
    const [ingredients, setIngredients] = useState([]);
    const [recipe, setRecipe] = useState("");
    const recipeSection = useRef(null);

    function submit(formData)
    {
        const ingredient = formData.get("ingredient");
        setIngredients(prevIngredients => [...prevIngredients, ingredient])
    }

    async function getRecipe(){
        const generatedMarkup = await getRecipeFromMistral(ingredients);
        setRecipe(generatedMarkup);
    }

    useEffect(() => {
        if (recipe !== "" && recipeSection.current !== null) {
            recipeSection.current.scrollIntoView()
        }
    }, [recipe])

    return (
         <main>
           <form action={submit} className="add-ingredient-form">
               <input type="text" placeholder="e.g. oregano" name="ingredient"/>
               <button>Add ingredient</button>
           </form> 
           {ingredients.length > 0 && <IngredientsList ref={recipeSection} getRecipe={getRecipe}  ingredients={ingredients}/>}
            
            {recipe && <ClaudeRecipe recipe={recipe}/>}
         </ main>
    )
}