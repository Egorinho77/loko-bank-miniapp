
import ProductDetail from './ProductDetail';

export default function SavingsDailyPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'savings-daily',
        name: 'Локо-Счёт Плюс',
        subtitle: 'Накопительный счёт на ежедневный остаток',
        description: 'Счёт, на котором проценты начисляются на ежедневный остаток средств. Подходит для накопления с возможностью свободного доступа к деньгам.',
        category: 'savings',
        icon: '₽',
        color: 'light',
        features: [
          'Начисление процентов на ежедневный остаток',
          'Пополнение счёта',
          'Свободное распоряжение средствами',
          'Ежемесячная выплата процентов',
        ],
        conditions: [
          'Срок: бессрочно',
          'Максимальная сумма: до 10 млн ₽',
          'Ставка зависит от действующих условий банка',
        ],
        url: 'https://www.lockobank.ru/personal/vklady-i-scheta/',
      }}
    />
  );
}
