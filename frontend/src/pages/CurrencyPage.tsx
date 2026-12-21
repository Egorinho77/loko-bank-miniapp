
import { useEffect, useState } from 'react';
import { RefreshCw, ArrowUpDown, ExternalLink } from 'lucide-react';
import './CurrencyPage.css';

interface CurrencyRate {
  CharCode: string;
  Name: string;
  Value: number;
  Nominal: number;
}

interface CurrencyResponse {
  Date: string;
  Valute: Record<string, CurrencyRate>;
}

const currencyCodes = ['USD', 'EUR', 'CNY'];

export default function CurrencyPage() {
  const [rates, setRates] = useState<CurrencyRate[]>([]);
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [amount, setAmount] = useState('100');
  const [currency, setCurrency] = useState('USD');

  const loadRates = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        'https://www.cbr-xml-daily.ru/daily_json.js',
        { cache: 'no-store' }
      );

      if (!response.ok) {
        throw new Error('Не удалось получить курсы валют');
      }

      const data: CurrencyResponse = await response.json();

      const actualRates = currencyCodes.map(
        (code) => data.Valute[code]
      ).filter(Boolean);

      if (actualRates.length !== currencyCodes.length) {
        throw new Error('Получены не все курсы валют');
      }

      setRates(actualRates);
      setDate(data.Date);
    } catch {
      console.error('Ошибка загрузки курсов валют:', err),
      setError('Не удалось загрузить курсы. Проверьте подключение к интернету.');
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRates();
  }, []);

  const selectedRate = rates.find(
    (rate) => rate.CharCode === currency
  );

  const rubAmount = Number(amount) || 0;

  const convertedAmount = selectedRate
    ? (rubAmount * selectedRate.Nominal) / selectedRate.Value
    : 0;

  const formatNumber = (value: number) =>
    new Intl.NumberFormat('ru-RU', {
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <div className="currency-page">
      <section className="currency-heading">
        <span className="currency-eyebrow">ФИНАНСОВАЯ ИНФОРМАЦИЯ</span>
        <h1>Курсы валют</h1>
        <p>
          Актуальные справочные курсы иностранных валют
          по отношению к российскому рублю.
        </p>
      </section>

      <section className="currency-rates-card">
        <div className="currency-card-heading">
          <div>
            <h2>Курсы валют</h2>
            <p>Банк России</p>
          </div>

          <button
            className="currency-refresh"
            onClick={loadRates}
            disabled={loading}
            aria-label="Обновить курсы"
          >
            <RefreshCw size={19} className={loading ? 'refresh-spinning' : ''} />
          </button>
        </div>

        {loading ? (
          <div className="currency-status">
            Загружаем курсы валют...
          </div>
        ) : error ? (
          <div className="currency-error">
            <p>{error}</p>
            <button onClick={loadRates}>Повторить</button>
          </div>
        ) : (
          <>
            <div className="currency-list">
              {rates.map((rate) => (
                <div className="currency-row" key={rate.CharCode}>
                  <div className="currency-name">
                    <strong>{rate.CharCode}</strong>
                    <span>{rate.Name}</span>
                  </div>

                  <div className="currency-value">
                    <strong>
                      {formatNumber(rate.Value / rate.Nominal)} ₽
                    </strong>
                    <span>за 1 единицу</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="currency-updated">
              Дата курса: {new Date(date).toLocaleDateString('ru-RU')}
            </div>
          </>
        )}
      </section>

      <section className="currency-converter">
        <div className="converter-heading">
          <div className="converter-icon">
            <ArrowUpDown size={23} />
          </div>
          <div>
            <h2>Конвертер валют</h2>
            <p>Перевод иностранной валюты в рубли</p>
          </div>
        </div>

        <label htmlFor="currency-amount">Сумма в рублях</label>
        <input
          id="currency-amount"
          type="number"
          min="0"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="Введите сумму"
        />

        <label htmlFor="currency-select">Валюта</label>
        <select
          id="currency-select"
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
        >
          <option value="USD">Доллар США (USD)</option>
          <option value="EUR">Евро (EUR)</option>
          <option value="CNY">Китайский юань (CNY)</option>
        </select>

        <div className="converter-result">
          <span>Примерная сумма</span>
          <strong>
            {loading || error
              ? '—'
              : `${formatNumber(convertedAmount)} ${currency}`}
          </strong>
          <small>
            Расчёт по справочному курсу Банка России.
          </small>
        </div>
      </section>

      <section className="currency-bank-note">
        <h3>Курсы обмена Локо-Банка</h3>
        <p>
          Справочный курс Банка России может отличаться
          от курса покупки и продажи валюты в банке.
          Для обмена проверяйте актуальные условия Локо-Банка.
        </p>

        <a
          href="https://www.lockobank.ru/personal/currency/"
          target="_blank"
          rel="noreferrer"
        >
          Открыть курсы Локо-Банка
          <ExternalLink size={16} />
        </a>
      </section>

      <p className="currency-disclaimer">
        Информация носит справочный характер и не является
        предложением совершить валютную операцию.
      </p>
    </div>
  );
}
