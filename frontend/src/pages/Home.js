import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [recipes, setRecipes] = useState([]);
  useEffect(()=>{
    api.get('/api/recipes').then(res=> setRecipes(res.data.data)).catch(err=> console.error(err));
  },[]);
  return (
    <div>
      <h2>Latest Recipes</h2>
      <div className="row">
        {recipes && recipes.map(r=> (
          <div className="col-md-4" key={r._id}>
            <div className="card mb-3">
              {r.imageUrl && <img src={r.imageUrl} className="card-img-top" alt={r.title}/>}
              <div className="card-body">
                <h5 className="card-title">{r.title}</h5>
                <p className="card-text">{r.description?.slice(0,100)}</p>
                <Link to={'/recipes/' + r._id} className="btn btn-sm btn-primary">View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
