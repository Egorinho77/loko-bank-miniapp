
import ProductDetail from './ProductDetail';

export default function FormulaLokoPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'formula-loko',
        name: 'Формула Локо',
        subtitle: 'Срочный вклад',
        description: 'Вклад для размещения денежных средств на установленный срок. Предусматривает ежемесячную выплату процентов.',
        category: 'savings',
        icon: '₽',
        color: 'dark',
        features: [
          'Ежемесячная выплата процентов',
          'Фиксация ставки на срок вклада',
          'Возможность оформления онлайн',
          'Страхование средств в системе АСВ',
        ],
        conditions: [
          'Срок: 182 дня',
          'Минимальная сумма: 300 000 ₽',
          'Максимальная сумма: 30 млн ₽',
          'Пополнение и частичное снятие не предусмотрены',
        ],
        url: 'https://www.lockobank.ru/personal/vklady-i-scheta/vklad/',
      }}
    />
  );
}
