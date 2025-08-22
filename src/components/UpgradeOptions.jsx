import React, { useState } from 'react';
import UpgradeCard from './UpgradeCard';
import ComparisonModal from './ComparisonModal';

const UpgradeOptions = ({ currentDevice, upgradeOptions, onStartOver }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleCompareToggle = (option) => {
    setSelectedOptions(prev => {
      const isSelected = prev.some(item => item.id === option.id);
      if (isSelected) {
        return prev.filter(item => item.id !== option.id);
      } else if (prev.length < 3) {
        return [...prev, option];
      }
      return prev;
    });
  };

  const handleShowComparison = () => {
    setShowComparison(true);
  };

  const handleCloseComparison = () => {
    setShowComparison(false);
  };

  return (
    <>
      <div className="slds-grid slds-gutters slds-wrap">
        {/* Current Device Summary */}
        <div className="slds-col slds-size_1-of-1">
          <article className="slds-card slds-m-bottom_medium">
            <div className="slds-card__header slds-grid">
              <header className="slds-media slds-media_center slds-has-flexi-truncate">
                <div className="slds-media__body">
                  <h2 className="slds-card__header-title">
                    <span>Your Current Device</span>
                  </h2>
                </div>
                <div className="slds-no-flex">
                  <button 
                    className="slds-button slds-button_neutral"
                    onClick={onStartOver}
                    data-name="start-over-button"
                    data-description="Start over with new device information"
                  >
                    Start Over
                  </button>
                </div>
              </header>
            </div>
            <div className="slds-card__body slds-card__body_inner">
              <div className="slds-grid slds-gutters">
                <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-3">
                  <div className="slds-text-body_small slds-text-color_weak">Device</div>
                  <div className="slds-text-body_regular">{currentDevice.deviceBrand} {currentDevice.deviceModel}</div>
                </div>
                <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-3">
                  <div className="slds-text-body_small slds-text-color_weak">Current Plan</div>
                  <div className="slds-text-body_regular">{currentDevice.currentPlan}</div>
                </div>
                <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-3">
                  <div className="slds-text-body_small slds-text-color_weak">Monthly Payment</div>
                  <div className="slds-text-body_regular">${currentDevice.monthlyPayment}</div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Upgrade Options Header */}
        <div className="slds-col slds-size_1-of-1">
          <div className="slds-grid slds-grid_align-spread slds-m-bottom_medium">
            <div className="slds-col">
              <h2 className="slds-text-heading_medium">Available Upgrade Options</h2>
              <p className="slds-text-body_small slds-text-color_weak">
                Found {upgradeOptions.length} upgrade options based on your current device and plan
              </p>
            </div>
            {selectedOptions.length > 1 && (
              <div className="slds-col slds-no-flex">
                <button 
                  className="slds-button slds-button_brand"
                  onClick={handleShowComparison}
                  data-name="compare-options-button"
                  data-description="Compare selected upgrade options side by side"
                >
                  Compare Selected ({selectedOptions.length})
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Upgrade Cards */}
        {upgradeOptions.map(option => (
          <div key={option.id} className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
            <UpgradeCard 
              option={option}
              currentDevice={currentDevice}
              isSelected={selectedOptions.some(item => item.id === option.id)}
              onCompareToggle={handleCompareToggle}
              canSelect={selectedOptions.length < 3 || selectedOptions.some(item => item.id === option.id)}
            />
          </div>
        ))}
      </div>

      {/* Comparison Modal */}
      {showComparison && (
        <ComparisonModal 
          options={selectedOptions}
          currentDevice={currentDevice}
          onClose={handleCloseComparison}
        />
      )}
    </>
  );
};

export default UpgradeOptions;
