import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, DollarSign, Users, BarChart } from 'lucide-react';
interface ActionButtonProps {
  title: string;
  description: string;
  icon: 'expense' | 'payment' | 'workers' | 'analytics';
  to: string;
}
const ActionButton: React.FC<ActionButtonProps> = ({
  title,
  description,
  icon,
  to
}) => {
  const getIcon = () => {
    switch (icon) {
      case 'expense':
        return <PlusCircle className="h-6 w-6 text-white" />;
      case 'payment':
        return <DollarSign className="h-6 w-6 text-white" />;
      case 'workers':
        return <Users className="h-6 w-6 text-white" />;
      case 'analytics':
        return <BarChart className="h-6 w-6 text-white" />;
      default:
        return <PlusCircle className="h-6 w-6 text-white" />;
    }
  };
  const getBgColor = () => {
    switch (icon) {
      case 'expense':
        return 'bg-[#2e7d32]';
      case 'payment':
        return 'bg-[#1976d2]';
      case 'workers':
        return 'bg-[#7b1fa2]';
      case 'analytics':
        return 'bg-[#f57c00]';
      default:
        return 'bg-[#2e7d32]';
    }
  };
  return <Link to={to} className="block w-full">
      <div className="border rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
        <div className="flex items-start space-x-4">
          <div className={`${getBgColor()} p-3 rounded-full`}>{getIcon()}</div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
      </div>
    </Link>;
};
export default ActionButton;