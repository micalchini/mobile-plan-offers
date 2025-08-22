import React, { useState } from 'react';
import { DEVICE_BRANDS, PLAN_TYPES, CONTRACT_LENGTHS } from '../constants/deviceConstants';

const CurrentDeviceForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    deviceBrand: '',
    deviceModel: '',
    purchaseDate: '',
    currentPlan: '',
    monthlyPayment: '',
    contractLength: '',
    dataUsage: '',
    upgradeEligible: false
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.deviceBrand) newErrors.deviceBrand = 'Device brand is required';
    if (!formData.deviceModel) newErrors.deviceModel = 'Device model is required';
    if (!formData.purchaseDate) newErrors.purchaseDate = 'Purchase date is required';
    if (!formData.currentPlan) newErrors.currentPlan = 'Current plan is required';
    if (!formData.monthlyPayment) newErrors.monthlyPayment = 'Monthly payment is required';
    if (!formData.contractLength) newErrors.contractLength = 'Contract length is required';
    if (!formData.dataUsage) newErrors.dataUsage = 'Data usage is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <article className="slds-card">
      <div className="slds-card__header slds-grid">
        <header className="slds-media slds-media_center slds-has-flexi-truncate">
          <div className="slds-media__body">
            <h2 className="slds-card__header-title">
              <span>Current Device & Contract Details</span>
            </h2>
          </div>
        </header>
      </div>
      <div className="slds-card__body slds-card__body_inner">
        <form onSubmit={handleSubmit}>
          <div className="slds-grid slds-gutters slds-wrap">
            {/* Device Information */}
            <div className="slds-col slds-size_1-of-1">
              <h3 className="slds-text-heading_small slds-m-bottom_medium">Device Information</h3>
            </div>
            
            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="device-brand">
                  Device Brand *
                </label>
                <div className="slds-form-element__control">
                  <div className="slds-select_container">
                    <select 
                      id="device-brand"
                      name="deviceBrand"
                      className={`slds-select ${errors.deviceBrand ? 'slds-has-error' : ''}`}
                      value={formData.deviceBrand}
                      onChange={handleInputChange}
                      data-name="device-brand-select"
                      data-description="Select the brand of your current device"
                    >
                      <option value="">Select Brand</option>
                      {DEVICE_BRANDS.map(brand => (
                        <option key={brand} value={brand}>{brand}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {errors.deviceBrand && (
                  <div className="slds-form-element__help">{errors.deviceBrand}</div>
                )}
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="device-model">
                  Device Model *
                </label>
                <div className="slds-form-element__control">
                  <input 
                    type="text" 
                    id="device-model"
                    name="deviceModel"
                    className={`slds-input ${errors.deviceModel ? 'slds-has-error' : ''}`}
                    placeholder="e.g., iPhone 13, Galaxy S21"
                    value={formData.deviceModel}
                    onChange={handleInputChange}
                    data-name="device-model-input"
                    data-description="Enter the specific model of your current device"
                  />
                </div>
                {errors.deviceModel && (
                  <div className="slds-form-element__help">{errors.deviceModel}</div>
                )}
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="purchase-date">
                  Purchase Date *
                </label>
                <div className="slds-form-element__control">
                  <input 
                    type="date" 
                    id="purchase-date"
                    name="purchaseDate"
                    className={`slds-input ${errors.purchaseDate ? 'slds-has-error' : ''}`}
                    value={formData.purchaseDate}
                    onChange={handleInputChange}
                    data-name="purchase-date-input"
                    data-description="Select when you purchased your current device"
                  />
                </div>
                {errors.purchaseDate && (
                  <div className="slds-form-element__help">{errors.purchaseDate}</div>
                )}
              </div>
            </div>

            {/* Contract Information */}
            <div className="slds-col slds-size_1-of-1 slds-m-top_large">
              <h3 className="slds-text-heading_small slds-m-bottom_medium">Contract Information</h3>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="current-plan">
                  Current Plan *
                </label>
                <div className="slds-form-element__control">
                  <div className="slds-select_container">
                    <select 
                      id="current-plan"
                      name="currentPlan"
                      className={`slds-select ${errors.currentPlan ? 'slds-has-error' : ''}`}
                      value={formData.currentPlan}
                      onChange={handleInputChange}
                      data-name="current-plan-select"
                      data-description="Select your current mobile plan type"
                    >
                      <option value="">Select Plan</option>
                      {PLAN_TYPES.map(plan => (
                        <option key={plan.value} value={plan.value}>{plan.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {errors.currentPlan && (
                  <div className="slds-form-element__help">{errors.currentPlan}</div>
                )}
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="monthly-payment">
                  Monthly Payment *
                </label>
                <div className="slds-form-element__control">
                  <input 
                    type="number" 
                    id="monthly-payment"
                    name="monthlyPayment"
                    className={`slds-input ${errors.monthlyPayment ? 'slds-has-error' : ''}`}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    value={formData.monthlyPayment}
                    onChange={handleInputChange}
                    data-name="monthly-payment-input"
                    data-description="Enter your current monthly payment amount"
                  />
                </div>
                {errors.monthlyPayment && (
                  <div className="slds-form-element__help">{errors.monthlyPayment}</div>
                )}
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="contract-length">
                  Contract Length *
                </label>
                <div className="slds-form-element__control">
                  <div className="slds-select_container">
                    <select 
                      id="contract-length"
                      name="contractLength"
                      className={`slds-select ${errors.contractLength ? 'slds-has-error' : ''}`}
                      value={formData.contractLength}
                      onChange={handleInputChange}
                      data-name="contract-length-select"
                      data-description="Select your contract length"
                    >
                      <option value="">Select Length</option>
                      {CONTRACT_LENGTHS.map(length => (
                        <option key={length.value} value={length.value}>{length.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {errors.contractLength && (
                  <div className="slds-form-element__help">{errors.contractLength}</div>
                )}
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
              <div className="slds-form-element">
                <label className="slds-form-element__label" htmlFor="data-usage">
                  Average Monthly Data Usage (GB) *
                </label>
                <div className="slds-form-element__control">
                  <input 
                    type="number" 
                    id="data-usage"
                    name="dataUsage"
                    className={`slds-input ${errors.dataUsage ? 'slds-has-error' : ''}`}
                    placeholder="e.g., 15"
                    min="0"
                    value={formData.dataUsage}
                    onChange={handleInputChange}
                    data-name="data-usage-input"
                    data-description="Enter your average monthly data usage in GB"
                  />
                </div>
                {errors.dataUsage && (
                  <div className="slds-form-element__help">{errors.dataUsage}</div>
                )}
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-m-top_medium">
              <div className="slds-form-element">
                <div className="slds-form-element__control">
                  <div className="slds-checkbox">
                    <input 
                      type="checkbox" 
                      id="upgrade-eligible"
                      name="upgradeEligible"
                      checked={formData.upgradeEligible}
                      onChange={handleInputChange}
                      data-name="upgrade-eligible-checkbox"
                      data-description="Check if you believe you are eligible for an upgrade"
                    />
                    <label className="slds-checkbox__label" htmlFor="upgrade-eligible">
                      <span className="slds-checkbox_faux"></span>
                      <span className="slds-form-element__label">I believe I'm eligible for an upgrade</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="slds-col slds-size_1-of-1 slds-m-top_large">
              <button 
                type="submit" 
                className="slds-button slds-button_brand"
                disabled={isLoading}
                data-name="find-upgrades-button"
                data-description="Submit form to find available upgrade options"
              >
                {isLoading ? 'Finding Upgrades...' : 'Find My Upgrade Options'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </article>
  );
};

export default CurrentDeviceForm;
