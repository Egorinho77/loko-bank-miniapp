
import ProductDetail from './ProductDetail';

export default function CashLoanPage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'cash-loan',
        name: 'Кредит наличными',
        subtitle: 'Кредит на любые цели',
        description: 'Кредитный продукт для финансирования личных расходов и других потребностей заёмщика.',
        category: 'credits',
        icon: '₽',
        color: 'dark',
        features: [
          'Использование средств на любые цели',
          'Подача заявки онлайн',
          'Возможность оформления без посещения отделения',
          'Управление кредитом онлайн',
        ],
        conditions: [
          'Сумма и срок определяются условиями банка',
          'Процентная ставка зависит от индивидуальных параметров заявки',
          'Решение принимается банком после рассмотрения заявки',
        ],
        url: 'https://www.lockobank.ru/personal/kredit/',
      }}
    />
  );
}
