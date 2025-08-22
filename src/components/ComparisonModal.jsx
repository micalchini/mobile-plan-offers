import React from 'react';
import { formatCurrency, calculateSavings } from '../utils/priceUtils';

const ComparisonModal = ({ options, currentDevice, onClose }) => {
  return (
    <section 
      role="dialog" 
      tabIndex="-1" 
      aria-labelledby="modal-heading-01" 
      aria-modal="true" 
      aria-describedby="modal-content-id-1" 
      className="slds-modal slds-fade-in-open"
    >
      <div className="slds-modal__container">
        <header className="slds-modal__header">
          <button 
            className="slds-button slds-button_icon slds-modal__close slds-button_icon-inverse" 
            title="Close"
            onClick={onClose}
            data-name="close-comparison-modal"
            data-description="Close the upgrade options comparison modal"
          >
            <span className="slds-assistive-text">Close</span>
          </button>
          <h2 id="modal-heading-01" className="slds-modal__title slds-hyphenate">
            Compare Upgrade Options
          </h2>
          <p className="slds-m-top_x-small">
            Side-by-side comparison of your selected upgrade options
          </p>
        </header>
        <div className="slds-modal__content slds-p-around_medium" id="modal-content-id-1">
          <div className="slds-scrollable_x">
            <table className="slds-table slds-table_cell-buffer slds-table_bordered slds-table_col-bordered">
              <thead>
                <tr className="slds-line-height_reset">
                  <th scope="col" className="slds-text-title_caps">Feature</th>
                  {options.map(option => (
                    <th key={option.id} scope="col" className="slds-text-align_center">
                      <div className="slds-truncate">{option.deviceName}</div>
                      <div className="slds-text-body_small slds-text-color_weak">{option.planName}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="slds-text-title_caps">Monthly Price</th>
                  {options.map(option => (
                    <td key={option.id} className="slds-text-align_center">
                      <div className="slds-text-heading_small">{formatCurrency(option.monthlyPrice)}</div>
                      {(() => {
                        const savings = calculateSavings(currentDevice.monthlyPayment, option.monthlyPrice);
                        return savings !== 0 && (
                          <div className={`slds-text-body_small ${savings > 0 ? 'slds-text-color_success' : 'slds-text-color_error'}`}>
                            {savings > 0 ? 'Save ' : 'Pay '}{formatCurrency(Math.abs(savings))}
                          </div>
                        );
                      })()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="slds-text-title_caps">Upfront Cost</th>
                  {options.map(option => (
                    <td key={option.id} className="slds-text-align_center">
                      {formatCurrency(option.upfrontCost)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="slds-text-title_caps">Data Allowance</th>
                  {options.map(option => (
                    <td key={option.id} className="slds-text-align_center">
                      {option.dataAllowance}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="slds-text-title_caps">Contract Length</th>
                  {options.map(option => (
                    <td key={option.id} className="slds-text-align_center">
                      {option.contractLength}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="slds-text-title_caps">Category</th>
                  {options.map(option => (
                    <td key={option.id} className="slds-text-align_center">
                      <span className={`slds-badge ${
                        option.category === 'upgrade' ? 'slds-theme_success' : 
                        option.category === 'sidegrade' ? 'slds-theme_warning' : 
                        'slds-theme_info'
                      }`}>
                        {option.category.toUpperCase()}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="slds-text-title_caps">Key Features</th>
                  {options.map(option => (
                    <td key={option.id} className="slds-text-align_left">
                      <ul className="slds-list_dotted">
                        {option.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="slds-text-body_small">{feature}</li>
                        ))}
                        {option.features.length > 3 && (
                          <li className="slds-text-body_small slds-text-color_weak">
                            +{option.features.length - 3} more features
                          </li>
                        )}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <footer className="slds-modal__footer">
          <button 
            className="slds-button slds-button_neutral"
            onClick={onClose}
            data-name="close-comparison-footer"
            data-description="Close comparison and return to upgrade options"
          >
            Close Comparison
          </button>
        </footer>
      </div>
    </section>
  );
};

export default ComparisonModal;
