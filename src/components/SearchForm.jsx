import React, { useState } from 'react';
import styles from './input.module.css';

function SearchForm({ onSearch }) {
  const [username, setUsername] = useState('');

  const handleClick = () => {
    if (username.trim() !== '') {
      onSearch(username.trim());
    }
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Enter GitHub username..."
        className={styles.inputField}
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <button className={styles.button} onClick={handleClick}>
        Search
      </button>
    </div>
  );
}

export default SearchForm;
