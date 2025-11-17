import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
interface SummaryCardProps {
  title: string;
  value: number;
  type: 'income' | 'expense' | 'profit' | 'payment';
}
const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  type
}) => {
  const getCardDetails = () => {
    switch (type) {
      case 'income':
        return {
          bgColor: 'bg-green-50',
          textColor: 'text-green-700',
          borderColor: 'border-green-200',
          icon: <DollarSign className="h-8 w-8 text-green-500" />
        };
      case 'expense':
        return {
          bgColor: 'bg-red-50',
          textColor: 'text-red-700',
          borderColor: 'border-red-200',
          icon: <TrendingDown className="h-8 w-8 text-red-500" />
        };
      case 'profit':
        return {
          bgColor: 'bg-blue-50',
          textColor: 'text-blue-700',
          borderColor: 'border-blue-200',
          icon: <TrendingUp className="h-8 w-8 text-blue-500" />
        };
      case 'payment':
        return {
          bgColor: 'bg-amber-50',
          textColor: 'text-amber-700',
          borderColor: 'border-amber-200',
          icon: <AlertCircle className="h-8 w-8 text-amber-500" />
        };
      default:
        return {
          bgColor: 'bg-gray-50',
          textColor: 'text-gray-700',
          borderColor: 'border-gray-200',
          icon: <DollarSign className="h-8 w-8 text-gray-500" />
        };
    }
  };
  const {
    bgColor,
    textColor,
    borderColor,
    icon
  } = getCardDetails();
  return <div className={`${bgColor} ${borderColor} border rounded-lg p-5 shadow-sm`}>
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-medium text-gray-700">{title}</h3>
          <p className={`text-2xl font-bold ${textColor}`}>
            KSH {(value * 130).toLocaleString()}
          </p>
        </div>
        <div>{icon}</div>
      </div>
    </div>;
};
export default SummaryCard;