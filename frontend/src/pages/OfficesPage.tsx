
import { useState } from 'react';
import {
  MapPin,
  Building2,
  CreditCard,
  ExternalLink,
  Phone,
  Info,
} from 'lucide-react';
import './OfficesPage.css';

type OfficeType = 'offices' | 'atms';

const OFFICIAL_MAP_URL =
  'https://www.lockobank.ru/about/branches/?city=all&type=ofices';

export default function OfficesPage() {
  const [activeType, setActiveType] = useState<OfficeType>('offices');

  const openOfficialMap = () => {
    window.open(OFFICIAL_MAP_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="offices-page">
      <div className="offices-heading">
        <div>
          <span className="offices-eyebrow">ЛОКО-БАНК</span>
          <h1>Офисы и банкоматы</h1>
          <p>Всё необходимое для обслуживания клиентов</p>
        </div>

        <div className="offices-heading-icon">
          <MapPin size={27} />
        </div>
      </div>

      <div className="offices-tabs">
        <button
          className={activeType === 'offices' ? 'active' : ''}
          onClick={() => setActiveType('offices')}
          type="button"
        >
          <Building2 size={17} />
          Отделения
        </button>

        <button
          className={activeType === 'atms' ? 'active' : ''}
          onClick={() => setActiveType('atms')}
          type="button"
        >
          <CreditCard size={17} />
          Банкоматы
        </button>
      </div>

      {activeType === 'offices' ? (
        <section className="office-info-card">
          <div className="office-info-icon">
            <Building2 size={24} />
          </div>

          <div className="office-info-content">
            <h2>Отделения Локо-Банка</h2>
            <p>
              Узнайте адреса отделений, режим работы и доступные
              услуги в официальном каталоге банка.
            </p>
          </div>

          <button
            className="office-main-button"
            onClick={openOfficialMap}
            type="button"
          >
            Найти отделение
            <ExternalLink size={17} />
          </button>
        </section>
      ) : (
        <section className="office-info-card">
          <div className="office-info-icon atm">
            <CreditCard size={24} />
          </div>

          <div className="office-info-content">
            <h2>Банкоматы</h2>
            <p>
              Проверьте актуальную информацию о доступности
              банкоматов на официальном сайте банка.
            </p>
          </div>

          <button
            className="office-main-button"
            onClick={openOfficialMap}
            type="button"
          >
            Проверить наличие
            <ExternalLink size={17} />
          </button>
        </section>
      )}

      <section className="offices-contact-card">
        <div className="offices-contact-title">
          <Phone size={19} />
          <h2>Нужна помощь?</h2>
        </div>

        <p>Свяжитесь с контактным центром Локо-Банка.</p>

        <a href="tel:88002505050" className="offices-phone">
          8 800 250-50-50
        </a>

        <span className="offices-phone-caption">
          Бесплатный звонок по России
        </span>
      </section>

      <div className="offices-note">
        <Info size={18} />
        <p>
          Адреса и график работы могут изменяться.
          Перед посещением рекомендуем проверять информацию
          на официальном сайте банка.
        </p>
      </div>

      <button
        className="offices-map-link"
        onClick={openOfficialMap}
        type="button"
      >
        <MapPin size={18} />
        Открыть официальную карту
        <ExternalLink size={16} />
      </button>
    </div>
  );
}
