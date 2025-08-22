import React, { useState } from 'react';
import CurrentDeviceForm from './CurrentDeviceForm';
import UpgradeOptions from './UpgradeOptions';
import { calculateUpgradePaths } from '../services/upgradeService';

const MobilePlanUpgrade = () => {
  const [currentDevice, setCurrentDevice] = useState(null);
  const [upgradeOptions, setUpgradeOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDeviceSubmit = async (deviceData) => {
    setIsLoading(true);
    try {
      const upgradePaths = await calculateUpgradePaths(deviceData);
      setCurrentDevice(deviceData);
      setUpgradeOptions(upgradePaths);
    } catch (error) {
      console.error('Error calculating upgrade paths:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartOver = () => {
    setCurrentDevice(null);
    setUpgradeOptions([]);
  };

  return (
    <div className="slds-grid slds-gutters slds-wrap">
      <div className="slds-col slds-size_1-of-1">
        <div className="slds-page-header">
          <div className="slds-page-header__row">
            <div className="slds-page-header__col-title">
              <div className="slds-media">
                <div className="slds-media__body">
                  <div className="slds-page-header__name">
                    <h1>
                      <span className="slds-page-header__title slds-truncate">
                        Mobile Plan Upgrade Center
                      </span>
                    </h1>
                  </div>
                  <p className="slds-page-header__name-meta">
                    Find the perfect upgrade path for your mobile device and plan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!currentDevice ? (
        <div className="slds-col slds-size_1-of-1">
          <CurrentDeviceForm 
            onSubmit={handleDeviceSubmit} 
            isLoading={isLoading}
          />
        </div>
      ) : (
        <div className="slds-col slds-size_1-of-1">
          <UpgradeOptions 
            currentDevice={currentDevice}
            upgradeOptions={upgradeOptions}
            onStartOver={handleStartOver}
          />
        </div>
      )}
    </div>
  );
};

export default MobilePlanUpgrade;
