
import ProductDetail from './ProductDetail';

export default function LokoDepositPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'loko-deposit',
        name: 'Локо-Вклад',
        subtitle: 'Срочный вклад с выбором выплаты процентов',
        description: 'Вклад с возможностью выбрать периодичность получения процентов: ежемесячно или в конце срока.',
        category: 'savings',
        icon: '₽',
        color: 'light',
        features: [
          'Выбор периодичности выплаты процентов',
          'Фиксированная ставка на срок',
          'Различные сроки размещения средств',
          'Возможность пролонгации',
        ],
        conditions: [
          'Срок: от 100 до 1 100 дней',
          'Минимальная сумма: 300 000 ₽',
          'Максимальная сумма: 50 млн ₽',
          'Пополнение и снятие не предусмотрены',
        ],
        url: 'https://www.lockobank.ru/personal/vklady-i-scheta/vklad/',
      }}
    />
  );
}
