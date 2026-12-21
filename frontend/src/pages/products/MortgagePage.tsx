
import ProductDetail from './ProductDetail';

export default function MortgagePage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'mortgage',
        name: 'Ипотека',
        subtitle: 'Кредит на приобретение недвижимости',
        description: 'Кредит под залог приобретаемой недвижимости для покупки жилья.',
        category: 'credits',
        icon: '🏡',
        color: 'dark',
        features: [
          'Финансирование покупки недвижимости',
          'Возможность подачи заявки',
          'Рассмотрение заявки банком',
          'Индивидуальные условия кредитования',
        ],
        conditions: [
          'Сумма: до 30 млн ₽',
          'Срок: до 20 лет',
          'Решение по заявке: по информации банка — за 15 минут',
          'Приобретаемая недвижимость выступает залогом',
        ],
        url: 'https://www.lockobank.ru/personal/kredit/',
      }}
    />
  );
}
