import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDescription from "./components/MovieDescription";
import Filter from "./components/Filter";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A skilled thief uses dream-sharing technology to steal valuable secrets.",
      posterURL: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      id: 2,
      title: "Interstellar",
      description: "A team travels through a wormhole searching for a new home for humanity.",
      posterURL: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_UF894,1000_QL80_.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
      id: 3,
      title: "The Dark Knight",
      description: "Batman faces the Joker, a criminal mastermind who unleashes chaos in Gotham.",
      posterURL: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
      id: 4,
      title: "Avatar",
      description: "A marine on an alien planet becomes part of the Na'vi people.",
      posterURL: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/5PSNL1qE6VY"
    },
    {
      id: 5,
      title: "Avengers: Endgame",
      description: "The Avengers assemble to undo the catastrophic actions of Thanos.",
      posterURL: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
    },
    {
      id: 6,
      title: "Titanic",
      description: "A love story unfolds aboard the doomed RMS Titanic.",
      posterURL: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/kVrqfYjkTdQ"
    },
    {
      id: 7,
      title: "Jurassic Park",
      description: "A dinosaur theme park turns deadly when the creatures escape.",
      posterURL: "https://image.tmdb.org/t/p/w500/9i3plLl89DHMz7mahksDaAo7HIS.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/QWBKEmWWL38"
    },
    {
      id: 8,
      title: "The Matrix",
      description: "A hacker discovers reality is a simulation controlled by machines.",
      posterURL: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/vKQi3bBA1y8"
    },
    {
      id: 9,
      title: "John Wick",
      description: "An ex-hitman goes on a revenge spree after his dog is killed.",
      posterURL: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/2AUmvWm5ZDQ"
    },
    {
      id: 10,
      title: "Black Panther",
      description: "T'Challa becomes king of Wakanda and faces enemies threatening his nation.",
      posterURL: "https://image.tmdb.org/t/p/w500/lHu1wtNaczFPGFDTrjCSzeLPTKN.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/xjDjIWPwcPU"
    },
    // IDs 21–40
{
  id: 11,
  title: "Batman Begins",
  description: "Bruce Wayne becomes Batman to fight crime in Gotham City.",
  posterURL: "https://image.tmdb.org/t/p/w500/1P3ZyEq02wcTMd3iE4ebtLvncvH.jpg",
  rating: 5,
  trailer: "https://www.youtube.com/embed/neY2xVmOfUM"
},
{
  id: 12,
  title: "Aquaman",
  description: "Arthur Curry, heir to Atlantis, must protect both worlds.",
  posterURL: "https://image.tmdb.org/t/p/w500/5Kg76ldv7VxeX9YlcQXiowHgdX6.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/WDkg3h8PCVU"
},

{
  id: 13,
  title: "Iron Man",
  description: "Tony Stark becomes the armored superhero Iron Man.",
  posterURL: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
  rating: 5,
  trailer: "https://www.youtube.com/embed/8hYlB38asDY"
},
{
  id: 14,
  title: "Captain America: Civil War",
  description: "Heroes are divided over government oversight, causing conflict.",
  posterURL: "https://image.tmdb.org/t/p/w500/6kbAMLteGO8yyewYau6bJ683sw7.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/dKrVegVI0Us"
},
{
  id: 15,
  title: "Doctor Strange in the Multiverse of Madness",
  description: "Doctor Strange explores alternate universes to stop new threats.",
  posterURL: "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/aWzlQ2N6qqg"
},
{
  id: 16,
  title: "Eternals",
  description: "Ancient beings reunite to protect humanity from the Deviants.",
  posterURL: "https://image.tmdb.org/t/p/w500/6AdXwFTRTAzggD2QUTt5B7JFGKL.jpg",
  rating: 3,
  trailer: "https://www.youtube.com/embed/x_me3xsvDgk"
},
{
  id: 17,
  title: "Guardians of the Galaxy Vol. 2",
  description: "The team uncovers Peter Quill's parentage and faces new threats.",
  posterURL: "https://image.tmdb.org/t/p/w500/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/d96cjJhvlMA"
},
{
  id: 18,
  title: "Ant-Man and the Wasp",
  description: "Scott Lang teams up with the Wasp to uncover secrets of the past.",
  posterURL: "https://image.tmdb.org/t/p/w500/rv1AWImgx386ULjcf62VYaW8zSt.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/1HpZevFifuo"
},

{
  id: 19,
  title: "Spider-Man: Far From Home",
  description: "Peter Parker goes on a school trip and faces a new villain, Mysterio.",
  posterURL: "https://image.tmdb.org/t/p/w500/rjbNpRMoVvqHmhmksbokcyCr7wn.jpg",
  rating: 5,
  trailer: "https://www.youtube.com/embed/Nt9L1jCKGnE"
},
{
  id: 20,
  title: "The Avengers",
  description: "Earth's mightiest heroes assemble to save the planet.",
  posterURL: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  rating: 5,
  trailer: "https://www.youtube.com/embed/eOrNdBpGMv8"
},
{
  id: 21,
  title: "Black Panther: Wakanda Forever",
  description: "Shuri steps up as the new Black Panther to defend Wakanda.",
  posterURL: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/_Z3QKkl1WyM"
},

{
  id: 22,
  title: "Avengers: Infinity War",
  description: "The Avengers face Thanos as he collects the Infinity Stones.",
  posterURL: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
  rating: 5,
  trailer: "https://www.youtube.com/embed/6ZfuNTqbHE8"
},

{
  id: 23,
  title: "Guardians of the Galaxy Holiday Special",
  description: "The Guardians celebrate Christmas with fun and chaos.",
  posterURL: "https://image.tmdb.org/t/p/w500/yFSIUVTCvgYrpalUktulvk3Gi5Y.jpg",
  rating: 3,
  trailer: "https://www.youtube.com/embed/W_oM1tKPq6Y"
},
{
  id: 24,
  title: "Doctor Strange: Multiverse of Madness",
  description: "Strange navigates alternate realities to save the multiverse.",
  posterURL: "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
  rating: 4,
  trailer: "https://www.youtube.com/embed/aWzlQ2N6qqg"
},


    // Add more movies here with unique ids if needed
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  return (
    <Router>
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <div className="container">
              <Filter setFilterTitle={setFilterTitle} setFilterRate={setFilterRate} />
              <MovieList
                movies={movies.filter(
                  (m) =>
                    m.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
                    m.rating >= filterRate
                )}
              />
            </div>
          }
        />

        {/* DESCRIPTION PAGE */}
        <Route path="/movie/:id" element={<MovieDescription movies={movies} />} />
      </Routes>
    </Router>
  );
}
