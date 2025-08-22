import React from 'react';
import { calculateSavings, formatCurrency } from '../utils/priceUtils';

const UpgradeCard = ({ option, currentDevice, isSelected, onCompareToggle, canSelect }) => {
  const savings = calculateSavings(currentDevice.monthlyPayment, option.monthlyPrice);
  const isUpgrade = option.category === 'upgrade';
  const isSidegrade = option.category === 'sidegrade';

  return (
    <article className={`slds-card ${option.recommended ? 'slds-card_boundary' : ''}`}>
      {option.recommended && (
        <div className="slds-card__header slds-theme_success">
          <div className="slds-text-align_center slds-text-color_inverse">
            <strong>RECOMMENDED</strong>
          </div>
        </div>
      )}
      
      <div className="slds-card__header slds-grid">
        <header className="slds-media slds-media_center slds-has-flexi-truncate">
          <div className="slds-media__body">
            <h3 className="slds-card__header-title">
              <span>{option.deviceName}</span>
            </h3>
            <p className="slds-text-body_small slds-text-color_weak">{option.planName}</p>
          </div>
          <div className="slds-no-flex">
            <span className={`slds-badge ${isUpgrade ? 'slds-theme_success' : isSidegrade ? 'slds-theme_warning' : 'slds-theme_info'}`}>
              {option.category.toUpperCase()}
            </span>
          </div>
        </header>
      </div>

      <div className="slds-card__body slds-card__body_inner">
        <div className="slds-grid slds-gutters slds-wrap">
          <div className="slds-col slds-size_1-of-2">
            <div className="slds-text-body_small slds-text-color_weak">Monthly Price</div>
            <div className="slds-text-heading_small">{formatCurrency(option.monthlyPrice)}</div>
          </div>
          <div className="slds-col slds-size_1-of-2">
            <div className="slds-text-body_small slds-text-color_weak">Upfront Cost</div>
            <div className="slds-text-heading_small">{formatCurrency(option.upfrontCost)}</div>
          </div>
          <div className="slds-col slds-size_1-of-2">
            <div className="slds-text-body_small slds-text-color_weak">Data Allowance</div>
            <div className="slds-text-body_regular">{option.dataAllowance}</div>
          </div>
          <div className="slds-col slds-size_1-of-2">
            <div className="slds-text-body_small slds-text-color_weak">Contract Length</div>
            <div className="slds-text-body_regular">{option.contractLength}</div>
          </div>
        </div>

        {savings !== 0 && (
          <div className={`slds-box slds-m-top_small ${savings > 0 ? 'slds-theme_success' : 'slds-theme_warning'}`}>
            <div className="slds-text-align_center">
              <div className="slds-text-body_small">Monthly {savings > 0 ? 'Savings' : 'Increase'}</div>
              <div className="slds-text-heading_small">
                {savings > 0 ? '-' : '+'}{formatCurrency(Math.abs(savings))}
              </div>
            </div>
          </div>
        )}

        <div className="slds-m-top_medium">
          <h4 className="slds-text-body_small slds-text-color_weak slds-m-bottom_x-small">Key Features</h4>
          <ul className="slds-list_dotted">
            {option.features.map((feature, index) => (
              <li key={index} className="slds-text-body_small">{feature}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="slds-card__footer">
        <div className="slds-grid slds-gutters">
          <div className="slds-col">
            <div className="slds-form-element">
              <div className="slds-form-element__control">
                <div className="slds-checkbox">
                  <input 
                    type="checkbox" 
                    id={`compare-${option.id}`}
                    checked={isSelected}
                    onChange={() => onCompareToggle(option)}
                    disabled={!canSelect}
                    data-name={`compare-checkbox-${option.id}`}
                    data-description={`Add ${option.deviceName} to comparison`}
                  />
                  <label className="slds-checkbox__label" htmlFor={`compare-${option.id}`}>
                    <span className="slds-checkbox_faux"></span>
                    <span className="slds-form-element__label slds-text-body_small">Compare</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="slds-col slds-no-flex">
            <button 
              className="slds-button slds-button_brand"
              data-name={`select-upgrade-${option.id}`}
              data-description={`Select ${option.deviceName} upgrade option`}
            >
              Select This Option
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default UpgradeCard;
