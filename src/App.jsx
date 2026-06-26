import React from 'react';
import './App.css';
import { useDispatch } from 'react-redux';
import { addPost } from './slices/socialslice.js';

  function addPostToSlice() {
    dispatch(addPost({ title: 'New Post' }));
    console.log('Post added!');
  }
function App() {
  return (
    <>
      <button onClick={addPostToSlice}>Add Book</button>
    </>
  );
}

export default App;


