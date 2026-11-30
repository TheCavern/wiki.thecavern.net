import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import items from './items.json';
import styles from './styles.module.css';

/**
 * Shows a MoFood item with its in-game icon.
 *
 *   <Item id="APPLE_PIE" />            -> icon + "Apple Pie"
 *   <Item id="APPLE_PIE" iconOnly />   -> icon only
 *   <Item id="APPLE_PIE" size={48} />  -> bigger icon
 *   <Item id="APPLE_PIE" name="Pie" /> -> icon + custom text
 *   <Item id="APPLE" amount={8} />     -> "8×" + icon + "Apple", kept on one line
 */
export default function Item({id, name, amount, iconOnly = false, size = 20}) {
  const item = items[id] || {name: id};
  const iconUrl = useBaseUrl(item.icon ? `/img/mofood/${item.icon}` : '/img/logo.png');
  const label = name ?? item.name;

  let icon;
  if (item.icon) {
    icon = (
      <img
        className={styles.icon}
        src={iconUrl}
        width={size}
        height={size}
        alt={iconOnly ? label : ''}
        title={label}
        loading="lazy"
      />
    );
  } else if (item.color) {
    icon = (
      <span
        className={styles.swatch}
        style={{width: size, height: size, background: item.color}}
        title={label}
        aria-hidden={!iconOnly}
      />
    );
  }

  return (
    <span className={styles.item}>
      {amount != null && <span>{amount}×</span>}
      {icon}
      {!iconOnly && <span>{label}</span>}
    </span>
  );
}
