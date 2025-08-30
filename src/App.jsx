import React, { useState } from 'react';
import axios from 'axios';
import SearchForm from './components/SearchForm';
import UserProfile from './components/UserProfile';
import styles from "./components/input.module.css"

function App() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);

  const handleSearch = (username) => {
    axios.get(`https://api.github.com/users/${username}`)
      .then(response => {
        setUserData(response.data);                      
        return axios.get(response.data.repos_url);
      })
      .then(response => {
        setRepos(response.data);                          
      })
      .catch(error => {
        console.error('Error fetching GitHub data:', error);
        setUserData(null);
        setRepos([]);
      });
  };

  return (
    <div>
      <SearchForm onSearch={handleSearch} />
      {userData && <UserProfile user={userData} repos={repos} />}
    </div>
  );
}

export default App;
