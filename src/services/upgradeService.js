import { UPGRADE_CATEGORIES } from '../constants/deviceConstants';
import { generateUpgradeOptions } from '../utils/upgradeGenerator';

export const calculateUpgradePaths = async (deviceData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  try {
    const upgradeOptions = generateUpgradeOptions(deviceData);
    
    // Sort by recommended first, then by category, then by monthly savings
    return upgradeOptions.sort((a, b) => {
      if (a.recommended && !b.recommended) return -1;
      if (!a.recommended && b.recommended) return 1;
      
      const categoryOrder = { upgrade: 0, sidegrade: 1, downgrade: 2 };
      const categoryDiff = categoryOrder[a.category] - categoryOrder[b.category];
      if (categoryDiff !== 0) return categoryDiff;
      
      return (deviceData.monthlyPayment - a.monthlyPrice) - (deviceData.monthlyPayment - b.monthlyPrice);
    });
  } catch (error) {
    console.error('Error calculating upgrade paths:', error);
    throw new Error('Failed to calculate upgrade options');
  }
};
