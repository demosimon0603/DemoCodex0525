import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import type { MenuItem } from '../../types/menu';
import styles from './MenuCarousel.module.css';

interface MenuCarouselProps {
  items: MenuItem[];
}

export function MenuCarousel({ items }: MenuCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollMenu = (direction: 'left' | 'right') => {
    const carousel = carouselRef.current;
    if (!carousel) {
      return;
    }

    const scrollDistance = Math.min(carousel.clientWidth * 0.86, 420);
    carousel.scrollBy({
      left: direction === 'right' ? scrollDistance : -scrollDistance,
      behavior: 'smooth',
    });
  };

  return (
    <div className={styles.carouselShell}>
      <div className={styles.controls} aria-label="菜單輪播控制">
        <button type="button" onClick={() => scrollMenu('left')} aria-label="向左瀏覽菜單">
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={() => scrollMenu('right')} aria-label="向右瀏覽菜單">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className={styles.carousel} ref={carouselRef} tabIndex={0} aria-label="可水平瀏覽的招牌菜單">
        {items.map((item) => (
          <article className={styles.menuCard} key={item.id}>
            <img src={item.imageUrl} alt={`${item.name} 餐點示意圖`} width="150" height="150" />
            <div>
              <p>{item.category}</p>
              <h3>{item.name}</h3>
              <span>NT$ {item.price.toLocaleString('zh-TW')}</span>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
