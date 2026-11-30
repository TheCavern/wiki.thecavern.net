import React from 'react';
import Item from './Item';
import styles from './styles.module.css';

/** A row of item icons, e.g. <Gallery ids={['APPLE', 'BANANA']} size={32} /> */
export default function Gallery({ids = [], size = 32, iconOnly = false}) {
  return (
    <div className={styles.gallery}>
      {ids.map((id) => (
        <Item key={id} id={id} size={size} iconOnly={iconOnly} />
      ))}
    </div>
  );
}
