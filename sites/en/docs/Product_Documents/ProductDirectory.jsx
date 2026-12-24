import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const products = [
  ['NX15', 'Bluetooth', '/img/bluetooth/nx15/module-integration/NX15-model-lineup-transparent.png'],
  ['NX40', 'Bluetooth', '/img/bluetooth/nx40/module-integration/NX40-module-options-transparent.png'],
  ['KSE-91A', 'Cellular', '/img/KSE-91A/KSE-91A-overview-transparent.png'],
  ['KSP-N51U', 'Cellular', '/img/KSP-N51U/KSP-N51U-overview-transparent.png'],
  ['KSP-N51U-M.2', 'Cellular', '/img/KSP-N51U-M2/KSP-N51U-M2-overview-transparent.png'],
  ['AS-611Bn', 'Radar', '/img/Sensor/Radars/product-documents/as-611bn-transparent.png'],
  ['AS-613', 'Radar', '/img/Sensor/Radars/product-documents/as-613-transparent.png'],
  ['AS-614', 'Radar', '/img/Sensor/Radars/product-documents/as-614-transparent.png'],
  ['AS-BW', 'Radar', '/img/Sensor/Radars/product-documents/as-bw-transparent.png'],
  ['NEO-Edge40', 'Industrial IoT', '/img/Neo_Edge40/NEO-Edge40_Overview.png'],
];

const filters = ['All', ...new Set(products.map(([, group]) => group))];

function ProductImage({path}) {
  const src = useBaseUrl(path);
  return <img src={src} alt="" loading="lazy" />;
}

export default function ProductDirectory() {
  const [filter, setFilter] = useState('All');
  const visibleProducts = products.filter(([, group]) => filter === 'All' || group === filter);

  return (
    <div className={styles.directory}>
      <p className={styles.lead}>Find technical documents and downloads for your KORLINX product.</p>
      <div className={styles.filters} role="group" aria-label="Filter by product group">
        {filters.map(group => (
          <button key={group} type="button" aria-pressed={filter === group} onClick={() => setFilter(group)}>
            {group}
          </button>
        ))}
      </div>
      <p className={styles.count} role="status">
        {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
      </p>
      <ul className={styles.catalog}>
        {visibleProducts.map(([model, group, image]) => (
          <li key={model}>
            <Link className={styles.tile} to={`/docs/Product_Documents/${model}-Product-Documents`}>
              <div className={styles.photo}><ProductImage path={image} /></div>
              <div className={styles.details}>
                <span className={styles.category}>{group}</span>
                <h2>{model}</h2>
                <span className={styles.action}>View documents</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
