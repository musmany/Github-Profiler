import React from 'react';
import styles from './profile.module.css';

function UserProfile({ user, repos }) {
  return (
    <div className={styles.card}>
      <img
        src={user.avatar_url}
        alt={`${user.login} avatar`}
        className={styles.avatar}
      />
      <h2 className={styles.name}>{user.name || user.login}</h2>
      <p className={styles.bio}>{user.bio || "No bio available"}</p>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <strong>{user.public_repos}</strong>
          <div>Repos</div>
        </div>
        <div className={styles.stat}>
          <strong>{user.followers}</strong>
          <div>Followers</div>
        </div>
      </div>

      <h3>Repositories</h3>
      <ul className={styles.repoList}>
        {repos.map(repo => (
          <li key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserProfile;
