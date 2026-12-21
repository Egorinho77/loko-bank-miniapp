
import ProductDetail from './ProductDetail';

export default function PropertyPledgePage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'property-pledge',
        name: 'Кредит под залог недвижимости',
        subtitle: 'Кредит с обеспечением недвижимостью',
        description: 'Кредитное предложение, при котором обеспечением исполнения обязательств выступает недвижимое имущество.',
        category: 'credits',
        icon: '🏠',
        color: 'light',
        features: [
          'Крупная сумма кредитования',
          'Возможность использования средств на различные цели',
          'Рассмотрение заявки банком',
          'Индивидуальные условия',
        ],
        conditions: [
          'Сумма: до 30 млн ₽',
          'Срок: до 20 лет',
          'Решение по двум документам согласно условиям банка',
          'Недвижимость оформляется в залог',
        ],
        url: 'https://www.lockobank.ru/personal/kredit/',
      }}
    />
  );
}
