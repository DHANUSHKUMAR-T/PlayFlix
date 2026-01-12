import { useState } from "react";
import API from "../services/api";

function Admin() {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    genre: "",
    thumbnail: "",
    videoUrl: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/movies", movie);
    alert("Movie added successfully");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Title" onChange={e=>setMovie({...movie,title:e.target.value})}/>
        <input placeholder="Description" onChange={e=>setMovie({...movie,description:e.target.value})}/>
        <input placeholder="Genre" onChange={e=>setMovie({...movie,genre:e.target.value})}/>
        <input placeholder="Thumbnail URL" onChange={e=>setMovie({...movie,thumbnail:e.target.value})}/>
        <input placeholder="Video URL" onChange={e=>setMovie({...movie,videoUrl:e.target.value})}/>
        <button>Add Movie</button>
      </form>
    </div>
  );
}

export default Admin;
