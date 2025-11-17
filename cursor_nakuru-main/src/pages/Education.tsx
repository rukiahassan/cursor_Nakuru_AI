import React, { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronDown, ChevronUp, Leaf, DollarSign, CloudRain, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
interface EducationTopic {
  id: string;
  title: string;
  icon: JSX.Element;
  content: string;
  expanded: boolean;
}
const Education: React.FC = () => {
  const [topics, setTopics] = useState<EducationTopic[]>([{
    id: 'financial-literacy',
    title: 'Financial Literacy for Farmers',
    icon: <DollarSign className="h-6 w-6 text-[#1976d2]" />,
    content: `
        <h3 class="font-bold mb-2">Understanding Farm Finances</h3>
        <p class="mb-4">Managing farm finances is crucial for sustainable agriculture. Start by separating personal and business finances to clearly track your farm's performance.</p>
        <h3 class="font-bold mb-2">Record Keeping</h3>
        <p class="mb-4">Keep detailed records of all income and expenses. This helps with tax preparation, loan applications, and identifying profitable or unprofitable areas of your farm.</p>
        <h3 class="font-bold mb-2">Budgeting for Seasonal Operations</h3>
        <p class="mb-4">Create seasonal budgets that account for planting, growing, and harvest expenses. Include contingency funds for unexpected costs like equipment repairs or weather damage.</p>
        <h3 class="font-bold mb-2">Building Farm Credit</h3>
        <p>A good credit history makes it easier to access loans for expansion or during difficult seasons. Make timely payments to suppliers and lenders to build your credit score over time.</p>
      `,
    expanded: false
  }, {
    id: 'crop-management',
    title: 'Crop Management Techniques',
    icon: <Leaf className="h-6 w-6 text-[#2e7d32]" />,
    content: `
        <h3 class="font-bold mb-2">Crop Selection</h3>
        <p class="mb-4">Choose crops that are well-suited to your local climate, soil conditions, and market demand. Consider diversifying to reduce risk from crop failure or market fluctuations.</p>
        <h3 class="font-bold mb-2">Soil Health Management</h3>
        <p class="mb-4">Regular soil testing helps determine nutrient needs. Use crop rotation, cover crops, and organic matter to maintain soil fertility and structure.</p>
        <h3 class="font-bold mb-2">Pest and Disease Management</h3>
        <p class="mb-4">Implement integrated pest management (IPM) to control pests while minimizing chemical use. Monitor crops regularly to catch problems early.</p>
        <h3 class="font-bold mb-2">Water Management</h3>
        <p>Efficient irrigation systems can save water and reduce costs. Consider drip irrigation for row crops and water harvesting techniques during rainy seasons.</p>
      `,
    expanded: false
  }, {
    id: 'climate-smart',
    title: 'Climate-Smart Farming',
    icon: <CloudRain className="h-6 w-6 text-[#0288d1]" />,
    content: `
        <h3 class="font-bold mb-2">Adapting to Climate Change</h3>
        <p class="mb-4">Climate change brings unpredictable weather patterns. Adapt by diversifying crops, using drought-resistant varieties, and implementing water conservation practices.</p>
        <h3 class="font-bold mb-2">Sustainable Practices</h3>
        <p class="mb-4">Minimize tillage to reduce soil erosion and carbon loss. Use organic fertilizers when possible and practice efficient resource management.</p>
        <h3 class="font-bold mb-2">Weather Monitoring</h3>
        <p class="mb-4">Use weather forecasting tools to plan planting and harvesting. Consider investing in weather insurance to protect against extreme events.</p>
        <h3 class="font-bold mb-2">Carbon Sequestration</h3>
        <p>Practices like agroforestry and cover cropping can help sequester carbon in soil, potentially qualifying for climate incentive programs in the future.</p>
      `,
    expanded: false
  }, {
    id: 'market-access',
    title: 'Market Access and Value Addition',
    icon: <TrendingUp className="h-6 w-6 text-[#f57c00]" />,
    content: `
        <h3 class="font-bold mb-2">Understanding Market Demand</h3>
        <p class="mb-4">Research market trends and consumer preferences before deciding what to grow. Consider contracts with buyers before planting season to ensure sales.</p>
        <h3 class="font-bold mb-2">Value Addition</h3>
        <p class="mb-4">Processing your produce (drying, milling, packaging) can increase its value and shelf life. Simple processing can often be done on-farm with minimal investment.</p>
        <h3 class="font-bold mb-2">Direct Marketing</h3>
        <p class="mb-4">Farmers markets, CSAs, and direct sales to restaurants can provide better prices than wholesale. Building relationships with customers creates loyal buyers.</p>
        <h3 class="font-bold mb-2">Digital Marketing</h3>
        <p>Use mobile platforms to find buyers, check market prices, and coordinate transportation. Digital payment systems can make transactions safer and more efficient.</p>
      `,
    expanded: false
  }, {
    id: 'farm-management',
    title: 'Farm Labor Management',
    icon: <Users className="h-6 w-6 text-[#7b1fa2]" />,
    content: `
        <h3 class="font-bold mb-2">Worker Recruitment and Retention</h3>
        <p class="mb-4">Finding and keeping reliable farm workers is essential. Offer fair wages, safe working conditions, and clear expectations to build a loyal workforce.</p>
        <h3 class="font-bold mb-2">Training and Skill Development</h3>
        <p class="mb-4">Invest in training for your workers on best practices, safety, and new techniques. Skilled workers are more productive and can help improve farm operations.</p>
        <h3 class="font-bold mb-2">Payment Systems</h3>
        <p class="mb-4">Use mobile money systems like M-Pesa for timely, transparent payments. Keep accurate records of hours worked and tasks completed.</p>
        <h3 class="font-bold mb-2">Seasonal Planning</h3>
        <p>Plan labor needs based on crop cycles. Consider sharing workers with neighboring farms during peak seasons to ensure everyone has access to labor when needed.</p>
      `,
    expanded: false
  }]);
  const toggleTopic = (id: string) => {
    setTopics(topics.map(topic => topic.id === id ? {
      ...topic,
      expanded: !topic.expanded
    } : topic));
  };
  return <div>
      <div className="flex items-center mb-6">
        <Link to="/" className="mr-4 text-[#2e7d32] hover:underline flex items-center">
          <ArrowLeft size={18} className="mr-1" /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">
          Farming Education Center
        </h1>
      </div>
      <div className="bg-[#f0f4c3] border border-[#dce775] rounded-lg p-5 mb-8">
        <div className="flex items-center">
          <BookOpen className="h-6 w-6 text-[#827717] mr-3" />
          <h2 className="text-xl font-semibold text-[#827717]">
            Learn and Grow
          </h2>
        </div>
        <p className="mt-2 text-[#827717]">
          Expand your knowledge about farming and finance. Better knowledge
          leads to better decisions and higher profits.
        </p>
      </div>
      <div className="space-y-4">
        {topics.map(topic => <div key={topic.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-5 flex justify-between items-center cursor-pointer hover:bg-gray-50" onClick={() => toggleTopic(topic.id)}>
              <div className="flex items-center">
                {topic.icon}
                <h3 className="font-semibold text-gray-800 ml-3">
                  {topic.title}
                </h3>
              </div>
              {topic.expanded ? <ChevronUp className="h-5 w-5 text-gray-500" /> : <ChevronDown className="h-5 w-5 text-gray-500" />}
            </div>
            {topic.expanded && <div className="px-5 pb-5 pt-2 border-t border-gray-100">
                <div className="prose prose-sm max-w-none text-gray-700" dangerouslySetInnerHTML={{
            __html: topic.content
          }} />
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <Link to="#" className="text-[#2e7d32] hover:underline text-sm flex items-center">
                    <BookOpen size={16} className="mr-1" /> Read more about this
                    topic
                  </Link>
                </div>
              </div>}
          </div>)}
      </div>
      <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Upcoming Farmer Training Sessions
        </h2>
        <div className="space-y-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium text-gray-800">
                  Modern Irrigation Techniques
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Learn water-saving irrigation methods for small farms.
                </p>
              </div>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                Oct 25, 2023
              </span>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium text-gray-800">
                  Farm Record Keeping Workshop
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Practical session on maintaining financial records for your
                  farm.
                </p>
              </div>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                Nov 10, 2023
              </span>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium text-gray-800">
                  Pest Management for Organic Farms
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Natural methods to control pests without chemicals.
                </p>
              </div>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                Nov 18, 2023
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default Education;