import React from "react"
import ClaudeRecipe from "./ClaudeRecipe.jsx"
import IngredientList from "./IngredientList.jsx"
//import {getRecipeFromChefClaude, getRecipeFromMistral } from "./ai.js"





export default function Main()
{

 const [ingredients, setIngredients] = React.useState(
        []
    )
 const [recipe, setRecipe] = React.useState("")
 
 
   async function getRecipe() {
      const recipeMarkdown= await getRecipeFromMistral(ingredients)
      setRecipe(recipeMarkdown)
    }

/*function handleSubmit(event)
{
event.preventDefault()
const formData= new FormData(event.currentTarget)
const newIngredient = formData.get("ingredient")
setIngredients((prev)=>[...prev,newIngredient])
event.target.reset()
console.log("From Submitted")
}
*/










function addingre(formData)
{
const newIngredient = formData.get("ingredient")
setIngredients((prev)=>[...prev,newIngredient])

}



return (
<main>
	<form action={addingre} /*onSubmit={handleSubmit}*/ className="add-ingredient"> 
		<input type="text" placeholder="e.g. oregano" aria-label="Add ingredient" name="ingredient" />
		<button>+ Add Ingredient</button>
	</form>
	
	
	
	{ingredients.length>0 && <IngredientList getRecipe={getRecipe} ingredient= {ingredients}/>}
		
	
	{recipe && <ClaudeRecipe recipe={recipe} />}
	
</main>

)

}
