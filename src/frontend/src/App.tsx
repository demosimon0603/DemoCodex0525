import { Clock, MapPin, Phone, Utensils } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { MenuCarousel } from './features/menu/MenuCarousel';
import { menuItems } from './services/menuItems';
import { restaurantHours } from './services/restaurantHours';

interface ReservationFormState {
  guestName: string;
  phoneNumber: string;
  partySize: string;
}

const initialReservationForm: ReservationFormState = {
  guestName: '',
  phoneNumber: '',
  partySize: '2',
};

export function App() {
  const [reservationForm, setReservationForm] = useState(initialReservationForm);
  const [reservationError, setReservationError] = useState('');
  const [reservationStatus, setReservationStatus] = useState('');
  const [isSubmittingReservation, setIsSubmittingReservation] = useState(false);

  const handleReservationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = reservationForm.guestName.trim();
    const trimmedPhone = reservationForm.phoneNumber.trim();

    if (!trimmedName || !trimmedPhone) {
      setReservationStatus('');
      setReservationError('請留下姓名與電話，我們才能協助保留座位。');
      return;
    }

    setReservationError('');
    setIsSubmittingReservation(true);

    window.setTimeout(() => {
      setIsSubmittingReservation(false);
      setReservationStatus(`已收到 ${trimmedName} 的訂位需求，我們會以 ${trimmedPhone} 回覆確認。`);
      setReservationForm(initialReservationForm);
    }, 450);
  };

  return (
    <main>
      <nav className="site-nav" aria-label="主要導覽">
        <a className="brand-mark" href="#top">
          DemoCodex0525
        </a>
        <div className="nav-links">
          <a href="#menu">菜單</a>
          <a href="#visit">資訊</a>
          <a href="#reserve">訂位</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-content">
          <p className="eyebrow">Western Steakhouse</p>
          <h1>DemoCodex0525 西部牛排館</h1>
          <p className="hero-copy">
            以炭火、香料與開放式爐台打造豪邁卻細緻的晚餐體驗，適合朋友聚餐、家庭慶祝與週末約會。
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#reserve">
              立即訂位
            </a>
            <a className="secondary-action" href="#menu">
              查看菜單
            </a>
          </div>
        </div>
      </section>

      <section className="section-shell feature-row" aria-label="餐廳特色">
        <article>
          <Utensils aria-hidden="true" />
          <h2>炭火主廚料理</h2>
          <p>每日現切牛排、慢烤肋排與爐烤海鮮，搭配自製醬汁與當季配菜。</p>
        </article>
        <article>
          <Clock aria-hidden="true" />
          <h2>晚餐與週末午餐</h2>
          <p>平日晚餐專注完整套餐節奏，週末開放午餐時段，適合提前安排聚會。</p>
        </article>
        <article>
          <MapPin aria-hidden="true" />
          <h2>市中心用餐據點</h2>
          <p>鄰近捷運與停車場，提供舒適桌距、吧台座位與四至六人聚餐區。</p>
        </article>
      </section>

      <section className="section-shell menu-section" id="menu">
        <div className="section-heading">
          <p className="eyebrow">Signature Menu</p>
          <h2>招牌菜單</h2>
        </div>
        <MenuCarousel items={menuItems} />
      </section>

      <section className="visit-band" id="visit">
        <div className="section-shell visit-grid">
          <div>
            <p className="eyebrow">Visit</p>
            <h2>營業資訊</h2>
            <p>
              歡迎線上留下訂位需求，或於營業時間來電確認座位。大型聚餐與包場可提前七日洽詢。
            </p>
          </div>
          <dl className="info-list">
            <div>
              <dt>地址</dt>
              <dd>台北市大安區牧場街 88 號 2 樓</dd>
            </div>
            <div>
              <dt>電話</dt>
              <dd>
                <a href="tel:+886227001888">02-2700-1888</a>
              </dd>
            </div>
            <div>
              <dt>營業時間</dt>
              <dd>
                {restaurantHours.weekdays}；{restaurantHours.weekend}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-shell reservation-section" id="reserve">
        <div>
          <p className="eyebrow">Reservation</p>
          <h2>預約座位</h2>
          <p>留下基本資訊後，服務團隊會以電話確認日期、時段與特殊需求。</p>
        </div>
        <form className="reservation-form" aria-label="訂位表單" onSubmit={handleReservationSubmit}>
          <label>
            姓名
            <input
              name="guestName"
              type="text"
              value={reservationForm.guestName}
              onChange={(event) => setReservationForm({ ...reservationForm, guestName: event.target.value })}
              placeholder="王小明"
              required
            />
          </label>
          <label>
            電話
            <input
              name="phoneNumber"
              type="tel"
              value={reservationForm.phoneNumber}
              onChange={(event) => setReservationForm({ ...reservationForm, phoneNumber: event.target.value })}
              placeholder="0912-345-678"
              required
            />
          </label>
          <label>
            人數
            <select
              name="partySize"
              value={reservationForm.partySize}
              onChange={(event) => setReservationForm({ ...reservationForm, partySize: event.target.value })}
            >
              <option value="1">1 位</option>
              <option value="2">2 位</option>
              <option value="4">4 位</option>
              <option value="6">6 位</option>
            </select>
          </label>
          {reservationError ? (
            <p className="form-message form-message-error" role="alert">
              {reservationError}
            </p>
          ) : null}
          {reservationStatus ? (
            <p className="form-message form-message-success" role="status">
              {reservationStatus}
            </p>
          ) : null}
          <button type="submit" disabled={isSubmittingReservation}>
            <Phone aria-hidden="true" />
            {isSubmittingReservation ? '送出中' : '送出訂位需求'}
          </button>
        </form>
      </section>
    </main>
  );
}
