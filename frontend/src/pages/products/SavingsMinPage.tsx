
import ProductDetail from './ProductDetail';

export default function SavingsMinPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'savings-min',
        name: 'Локо-Счёт Плюс',
        subtitle: 'Накопительный счёт на минимальный остаток',
        description: 'Накопительный счёт, по которому проценты рассчитываются исходя из минимального остатка денежных средств за расчётный период.',
        category: 'savings',
        icon: '₽',
        color: 'blue',
        features: [
          'Начисление процентов на минимальный остаток',
          'Возможность пополнения счёта',
          'Доступ к денежным средствам',
          'Ежемесячная выплата процентов',
        ],
        conditions: [
          'Срок: бессрочно',
          'Сумма: от 1 000 ₽ до 5 млн ₽',
          'Процентная ставка зависит от действующих условий банка',
        ],
        url: 'https://www.lockobank.ru/personal/vklady-i-scheta/',
      }}
    />
  );
}
