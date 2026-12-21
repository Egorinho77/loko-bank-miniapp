
import ProductDetail from './ProductDetail';

export default function RefinancingPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'refinancing',
        name: 'Рефинансирование кредитов',
        subtitle: 'Объединение кредитных обязательств',
        description: 'Возможность объединить несколько действующих кредитов в один для более удобного управления платежами.',
        category: 'credits',
        icon: '🔄',
        color: 'blue',
        features: [
          'Объединение нескольких кредитов',
          'Единый ежемесячный платёж',
          'Онлайн-оформление',
          'Возможность изменить условия кредитования',
        ],
        conditions: [
          'Сумма: до 10 млн ₽',
          'Срок: до 7 лет',
          'Возможность рефинансирования определяется банком',
          'Ставка зависит от индивидуальных условий',
        ],
        url: 'https://www.lockobank.ru/personal/kredit/',
      }}
    />
  );
}
