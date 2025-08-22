import { UPGRADE_CATEGORIES } from '../constants/deviceConstants';
import _ from 'lodash';

const DEVICE_DATABASE = {
  'Apple': {
    'iPhone 12': { tier: 3, releaseYear: 2020 },
    'iPhone 13': { tier: 4, releaseYear: 2021 },
    'iPhone 14': { tier: 5, releaseYear: 2022 },
    'iPhone 15': { tier: 6, releaseYear: 2023 },
    'iPhone 15 Pro': { tier: 7, releaseYear: 2023 }
  },
  'Samsung': {
    'Galaxy S21': { tier: 4, releaseYear: 2021 },
    'Galaxy S22': { tier: 5, releaseYear: 2022 },
    'Galaxy S23': { tier: 6, releaseYear: 2023 },
    'Galaxy S24': { tier: 7, releaseYear: 2024 }
  },
  'Google': {
    'Pixel 6': { tier: 4, releaseYear: 2021 },
    'Pixel 7': { tier: 5, releaseYear: 2022 },
    'Pixel 8': { tier: 6, releaseYear: 2023 }
  }
};

const PLAN_DATABASE = {
  'basic': { dataGB: 5, basePrice: 25 },
  'standard': { dataGB: 20, basePrice: 45 },
  'premium': { dataGB: 50, basePrice: 65 },
  'unlimited': { dataGB: 999, basePrice: 85 },
  'family': { dataGB: 100, basePrice: 120 },
  'business': { dataGB: 200, basePrice: 150 }
};

export const generateUpgradeOptions = (deviceData) => {
  const currentDeviceInfo = DEVICE_DATABASE[deviceData.deviceBrand]?.[deviceData.deviceModel];
  const currentTier = currentDeviceInfo?.tier || 3;
  const currentPlanInfo = PLAN_DATABASE[deviceData.currentPlan];
  const userDataUsage = parseInt(deviceData.dataUsage);
  
  const options = [];
  let optionId = 1;

  // Generate device upgrade options
  Object.entries(DEVICE_DATABASE).forEach(([brand, models]) => {
    Object.entries(models).forEach(([model, info]) => {
      // Skip current device
      if (brand === deviceData.deviceBrand && model === deviceData.deviceModel) {
        return;
      }

      // Generate options for different plans
      Object.entries(PLAN_DATABASE).forEach(([planType, planInfo]) => {
        // Skip if plan doesn't meet user's data needs
        if (planInfo.dataGB < userDataUsage && planInfo.dataGB !== 999) {
          return;
        }

        const devicePrice = calculateDevicePrice(info.tier, info.releaseYear);
        const monthlyPrice = planInfo.basePrice + (devicePrice / 24);
        
        const category = determineCategory(currentTier, info.tier);
        const upfrontCost = calculateUpfrontCost(devicePrice, category);
        
        const option = {
          id: optionId++,
          deviceName: `${brand} ${model}`,
          planName: `${planType.charAt(0).toUpperCase() + planType.slice(1)} Plan`,
          monthlyPrice: Math.round(monthlyPrice * 100) / 100,
          upfrontCost,
          dataAllowance: planInfo.dataGB === 999 ? 'Unlimited' : `${planInfo.dataGB}GB`,
          contractLength: '24 months',
          category,
          features: generateFeatures(brand, model, planType, info.tier),
          recommended: false
        };

        options.push(option);
      });
    });
  });

  // Mark recommended options
  const recommendedOptions = findRecommendedOptions(options, deviceData, currentTier);
  recommendedOptions.forEach(option => {
    option.recommended = true;
  });

  return _.take(options, 12); // Limit to 12 options
};

const calculateDevicePrice = (tier, releaseYear) => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - releaseYear;
  const basePrices = {
    3: 400, 4: 600, 5: 800, 6: 1000, 7: 1200
  };
  
  const basePrice = basePrices[tier] || 500;
  const depreciation = Math.max(0, age * 100);
  
  return Math.max(200, basePrice - depreciation);
};

const determineCategory = (currentTier, newTier) => {
  if (newTier > currentTier) return UPGRADE_CATEGORIES.UPGRADE;
  if (newTier === currentTier) return UPGRADE_CATEGORIES.SIDEGRADE;
  return UPGRADE_CATEGORIES.DOWNGRADE;
};

const calculateUpfrontCost = (devicePrice, category) => {
  const upfrontPercentages = {
    [UPGRADE_CATEGORIES.UPGRADE]: 0.15,
    [UPGRADE_CATEGORIES.SIDEGRADE]: 0.10,
    [UPGRADE_CATEGORIES.DOWNGRADE]: 0.05
  };
  
  return Math.round(devicePrice * upfrontPercentages[category]);
};

const generateFeatures = (brand, model, planType, tier) => {
  const baseFeatures = [
    '5G Network Support',
    'HD Voice Calling',
    'Mobile Hotspot'
  ];

  const brandFeatures = {
    'Apple': ['iMessage & FaceTime', 'Apple Pay', 'Siri Integration'],
    'Samsung': ['Samsung Pay', 'Bixby Assistant', 'DeX Desktop Mode'],
    'Google': ['Google Assistant', 'Pixel Camera Features', 'Pure Android Experience']
  };

  const planFeatures = {
    'basic': ['Call & Text', 'Basic Data'],
    'standard': ['Streaming Optimization', 'International Texting'],
    'premium': ['Premium Streaming', 'Cloud Storage', 'Priority Network'],
    'unlimited': ['Unlimited Everything', 'Premium Streaming', 'International Roaming'],
    'family': ['Multi-line Discount', 'Family Controls', 'Shared Data Pool'],
    'business': ['Business Support', 'Enterprise Security', 'Bulk Management']
  };

  const tierFeatures = {
    3: ['Standard Performance'],
    4: ['Enhanced Performance', 'Better Camera'],
    5: ['High Performance', 'Advanced Camera', 'Fast Charging'],
    6: ['Premium Performance', 'Pro Camera System', 'Wireless Charging'],
    7: ['Flagship Performance', 'Pro Max Camera', 'Ultra-Fast Charging', 'Premium Materials']
  };

  return [
    ...baseFeatures,
    ...(brandFeatures[brand] || []),
    ...(planFeatures[planType] || []),
    ...(tierFeatures[tier] || [])
  ].slice(0, 6);
};

const findRecommendedOptions = (options, deviceData, currentTier) => {
  const userDataUsage = parseInt(deviceData.dataUsage);
  const currentMonthly = parseFloat(deviceData.monthlyPayment);
  
  // Find options that are upgrades, within budget, and meet data needs
  const candidates = options.filter(option => {
    const meetsDataNeeds = option.dataAllowance === 'Unlimited' || 
                          parseInt(option.dataAllowance) >= userDataUsage * 1.2;
    const withinBudget = option.monthlyPrice <= currentMonthly * 1.3;
    const isUpgrade = option.category === UPGRADE_CATEGORIES.UPGRADE;
    
    return meetsDataNeeds && withinBudget && isUpgrade;
  });

  // Sort by value (savings vs features) and return top 2
  return _.take(
    _.sortBy(candidates, [
      option => currentMonthly - option.monthlyPrice, // Higher savings first
      option => -option.features.length // More features first
    ]).reverse(),
    2
  );
};
