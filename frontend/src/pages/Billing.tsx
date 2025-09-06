import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

interface BillingInfo {
  currentPlan: {
    name: string;
    price: number;
    billingCycle: 'monthly' | 'yearly';
    features: string[];
    nextBillingDate: string;
    status: 'active' | 'cancelled' | 'past_due';
  };
  paymentMethod: {
    type: 'card' | 'paypal' | 'bank';
    last4: string;
    brand: string;
    expiryMonth: number;
    expiryYear: number;
  };
  billingHistory: {
    id: string;
    date: string;
    amount: number;
    status: 'paid' | 'pending' | 'failed';
    description: string;
    invoiceUrl: string;
  }[];
  usage: {
    projects: number;
    teamMembers: number;
    storage: number;
    apiCalls: number;
  };
}

const Billing: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    currentPlan: {
      name: 'Professional',
      price: 19,
      billingCycle: 'monthly',
      features: [
        'Unlimited projects',
        'Up to 50 team members',
        'Advanced analytics',
        'Priority support',
        'API access'
      ],
      nextBillingDate: '2024-01-15',
      status: 'active'
    },
    paymentMethod: {
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      expiryMonth: 12,
      expiryYear: 2025
    },
    billingHistory: [
      {
        id: '1',
        date: '2023-12-15',
        amount: 19.00,
        status: 'paid',
        description: 'Professional Plan - Monthly',
        invoiceUrl: '#'
      },
      {
        id: '2',
        date: '2023-11-15',
        amount: 19.00,
        status: 'paid',
        description: 'Professional Plan - Monthly',
        invoiceUrl: '#'
      },
      {
        id: '3',
        date: '2023-10-15',
        amount: 19.00,
        status: 'paid',
        description: 'Professional Plan - Monthly',
        invoiceUrl: '#'
      }
    ],
    usage: {
      projects: 12,
      teamMembers: 8,
      storage: 2.5,
      apiCalls: 15420
    }
  });

  const availablePlans = [
    {
      name: 'Starter',
      price: 9,
      yearlyPrice: 90,
      description: 'Perfect for small teams',
      features: [
        'Up to 5 projects',
        'Up to 10 team members',
        'Basic analytics',
        'Email support'
      ],
      current: false
    },
    {
      name: 'Professional',
      price: 19,
      yearlyPrice: 190,
      description: 'Best for growing teams',
      features: [
        'Unlimited projects',
        'Up to 50 team members',
        'Advanced analytics',
        'Priority support',
        'API access'
      ],
      current: true
    },
    {
      name: 'Enterprise',
      price: 39,
      yearlyPrice: 390,
      description: 'For large organizations',
      features: [
        'Everything in Professional',
        'Unlimited team members',
        'Custom integrations',
        'Dedicated support',
        'SSO authentication'
      ],
      current: false
    }
  ];

  const handlePlanChange = async (planName: string) => {
    setLoading(true);
    try {
      // In a real app, you'd call the billing API
      // await billingAPI.changePlan(planName);
      
      setBillingInfo(prev => ({
        ...prev,
        currentPlan: {
          ...prev.currentPlan,
          name: planName,
          price: availablePlans.find(p => p.name === planName)?.price || prev.currentPlan.price
        }
      }));
      
      toast.success(`Successfully changed to ${planName} plan`);
      setShowUpgradeModal(false);
    } catch (error) {
      toast.error('Failed to change plan');
    } finally {
      setLoading(false);
    }
  };

  const handleBillingCycleChange = async (cycle: 'monthly' | 'yearly') => {
    setLoading(true);
    try {
      // In a real app, you'd call the billing API
      // await billingAPI.changeBillingCycle(cycle);
      
      setBillingInfo(prev => ({
        ...prev,
        currentPlan: {
          ...prev.currentPlan,
          billingCycle: cycle,
          price: cycle === 'yearly' 
            ? availablePlans.find(p => p.name === prev.currentPlan.name)?.yearlyPrice || prev.currentPlan.price
            : availablePlans.find(p => p.name === prev.currentPlan.name)?.price || prev.currentPlan.price
        }
      }));
      
      toast.success(`Billing cycle changed to ${cycle}`);
    } catch (error) {
      toast.error('Failed to change billing cycle');
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = (invoiceId: string) => {
    // In a real app, you'd generate and download the invoice
    toast.success('Invoice downloaded');
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'history', name: 'Billing History', icon: 'M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { id: 'usage', name: 'Usage', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Billing & Usage</h1>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowPaymentModal(true)}
            className="btn-secondary"
          >
            Update Payment
          </button>
          <button
            onClick={() => setShowUpgradeModal(true)}
            className="btn-primary"
          >
            Change Plan
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
              </svg>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Current Plan */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Current Plan</h2>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  billingInfo.currentPlan.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {billingInfo.currentPlan.status === 'active' ? 'Active' : 'Cancelled'}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{billingInfo.currentPlan.name}</h3>
                <p className="text-gray-600">
                  ${billingInfo.currentPlan.price}/{billingInfo.currentPlan.billingCycle === 'monthly' ? 'month' : 'year'}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Next billing date: {new Date(billingInfo.currentPlan.nextBillingDate).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="btn-primary"
                >
                  Change Plan
                </button>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Plan Features</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {billingInfo.currentPlan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <svg className="h-4 w-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Payment Method</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-12 w-16 bg-blue-500 rounded-lg mr-4 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {billingInfo.paymentMethod.brand} •••• {billingInfo.paymentMethod.last4}
                  </p>
                  <p className="text-sm text-gray-600">
                    Expires {billingInfo.paymentMethod.expiryMonth}/{billingInfo.paymentMethod.expiryYear}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowPaymentModal(true)}
                className="btn-secondary"
              >
                Update
              </button>
            </div>
          </div>

          {/* Billing Cycle Toggle */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Billing Cycle</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Current cycle: {billingInfo.currentPlan.billingCycle}</p>
                <p className="text-sm text-gray-500">
                  {billingInfo.currentPlan.billingCycle === 'yearly' 
                    ? 'Save 20% with yearly billing' 
                    : 'Switch to yearly billing to save 20%'
                  }
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`text-sm ${billingInfo.currentPlan.billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
                  Monthly
                </span>
                <button
                  onClick={() => handleBillingCycleChange(
                    billingInfo.currentPlan.billingCycle === 'monthly' ? 'yearly' : 'monthly'
                  )}
                  className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-500 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                  disabled={loading}
                >
                  <span
                    className={`${
                      billingInfo.currentPlan.billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                    } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                  />
                </button>
                <span className={`text-sm ${billingInfo.currentPlan.billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
                  Yearly
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Billing History Tab */}
      {activeTab === 'history' && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Billing History</h2>
          <div className="space-y-4">
            {billingInfo.billingHistory.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between py-4 border-b border-gray-200 last:border-b-0">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{invoice.description}</p>
                    <p className="text-sm text-gray-600">{new Date(invoice.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-lg font-semibold text-gray-900">${invoice.amount.toFixed(2)}</span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    invoice.status === 'paid' 
                      ? 'bg-green-100 text-green-800' 
                      : invoice.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </span>
                  <button
                    onClick={() => downloadInvoice(invoice.id)}
                    className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usage Tab */}
      {activeTab === 'usage' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Projects</p>
                  <p className="text-2xl font-semibold text-gray-900">{billingInfo.usage.projects}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Team Members</p>
                  <p className="text-2xl font-semibold text-gray-900">{billingInfo.usage.teamMembers}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Storage Used</p>
                  <p className="text-2xl font-semibold text-gray-900">{billingInfo.usage.storage} GB</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">API Calls</p>
                  <p className="text-2xl font-semibold text-gray-900">{billingInfo.usage.apiCalls.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Limits</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Projects</span>
                  <span className="text-gray-900">{billingInfo.usage.projects} / Unlimited</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Team Members</span>
                  <span className="text-gray-900">{billingInfo.usage.teamMembers} / 50</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '16%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Storage</span>
                  <span className="text-gray-900">{billingInfo.usage.storage} GB / 10 GB</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Change Plan</h3>
              <div className="space-y-3">
                {availablePlans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`p-4 border rounded-lg cursor-pointer ${
                      plan.current ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                    }`}
                    onClick={() => !plan.current && handlePlanChange(plan.name)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{plan.name}</h4>
                        <p className="text-sm text-gray-600">{plan.description}</p>
                        <p className="text-lg font-semibold text-gray-900">
                          ${plan.price}/{billingInfo.currentPlan.billingCycle === 'monthly' ? 'month' : 'year'}
                        </p>
                      </div>
                      {plan.current && (
                        <span className="text-sm font-medium text-primary-600">Current Plan</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Update Payment Method</h3>
              <p className="text-sm text-gray-600 mb-4">
                This feature would integrate with a payment processor like Stripe to securely update your payment method.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowPaymentModal(false);
                    toast.success('Payment method updated successfully!');
                  }}
                  className="btn-primary"
                >
                  Update Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;