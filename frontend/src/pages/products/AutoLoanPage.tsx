
import ProductDetail from './ProductDetail';

export default function AutoLoanPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'auto-loan',
        name: 'Автокредит',
        subtitle: 'Кредит на покупку автомобиля',
        description: 'Кредитное предложение для приобретения нового или подержанного автомобиля.',
        category: 'credits',
        icon: '🚘',
        color: 'light',
        features: [
          'Покупка нового или подержанного автомобиля',
          'Возможность оформления без первоначального взноса по условиям банка',
          'Рассмотрение заявки банком',
          'Выбор подходящего автомобиля',
        ],
        conditions: [
          'Сумма: до 9 млн ₽',
          'Срок: до 8 лет',
          'Требования к автомобилю определяются программой',
          'Индивидуальные условия кредитования',
        ],
        url: 'https://www.lockobank.ru/personal/kredit/',
      }}
    />
  );
}
