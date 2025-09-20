import React, { useEffect, useState } from 'react';
import api from '../api';
import { useParams } from 'react-router-dom';

export default function RecipeDetail(){
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  useEffect(()=>{
    api.get('/api/recipes/' + id).then(res=> setRecipe(res.data)).catch(err=> console.error(err));
  },[id]);
  if (!recipe) return <div>Loading...</div>;
  return (
    <div>
      <h2>{recipe.title}</h2>
      {recipe.imageUrl && <img src={recipe.imageUrl} alt={recipe.title} className="img-fluid mb-3" />}
      <p>{recipe.description}</p>
      <h5>Ingredients</h5><ul>{(recipe.ingredients||[]).map((ing,i)=><li key={i}>{ing}</li>)}</ul>
      <h5>Steps</h5><ol>{(recipe.steps||[]).map((s,i)=><li key={i}>{s}</li>)}</ol>
    </div>
  );
}
