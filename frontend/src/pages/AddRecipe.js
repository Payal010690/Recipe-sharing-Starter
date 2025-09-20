import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function AddRecipe(){
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  const [ingredients,setIngredients]=useState('');
  const [steps,setSteps]=useState('');
  const [image,setImage]=useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try{
      const form = new FormData();
      form.append('title', title);
      form.append('description', description);
      form.append('ingredients', JSON.stringify(ingredients.split('\n').map(s=>s.trim()).filter(Boolean)));
      form.append('steps', JSON.stringify(steps.split('\n').map(s=>s.trim()).filter(Boolean)));
      if (image) form.append('image', image);
      const token = localStorage.getItem('token');
      await api.post('/api/recipes', form, { headers: { 'Authorization': 'Bearer ' + token, 'Content-Type':'multipart/form-data' } });
      alert('Recipe added');
      nav('/');
    } catch (err) { alert(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="col-md-8 offset-md-2">
      <h3>Add Recipe</h3>
      <form onSubmit={submit}>
        <div className="mb-3"><input className="form-control" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" /></div>
        <div className="mb-3"><textarea className="form-control" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description"></textarea></div>
        <div className="mb-3"><textarea className="form-control" value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="Ingredients (one per line)"></textarea></div>
        <div className="mb-3"><textarea className="form-control" value={steps} onChange={e=>setSteps(e.target.value)} placeholder="Steps (one per line)"></textarea></div>
        <div className="mb-3"><input type="file" className="form-control" onChange={e=>setImage(e.target.files[0])} /></div>
        <button className="btn btn-success">Add Recipe</button>
      </form>
    </div>
  );
}
