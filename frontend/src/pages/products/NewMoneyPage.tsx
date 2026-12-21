
import ProductDetail from './ProductDetail';

export default function NewMoneyPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'new-money',
        name: 'Новые деньги',
        subtitle: 'Срочный вклад для новых денежных средств',
        description: 'Вклад для размещения средств, которые не находились на вкладах и счетах Локо-Банка в течение последних 30 календарных дней.',
        category: 'savings',
        icon: '₽',
        color: 'blue',
        features: [
          'Предложение для новых денежных средств',
          'Фиксированная ставка на срок вклада',
          'Выплата процентов в конце срока',
          'Возможность онлайн-оформления',
        ],
        conditions: [
          'Срок: от 100 до 1 100 дней',
          'Минимальная сумма: 300 000 ₽',
          'Максимальная сумма: 10 млн ₽',
          'Пополнение и снятие не предусмотрены',
        ],
        url: 'https://www.lockobank.ru/personal/vklady-i-scheta/vklad/novye-dengi/',
      }}
    />
  );
}
