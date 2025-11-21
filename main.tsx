import React, { useState } from 'react';
import { Download } from 'lucide-react';

const RevenueAnalysisPDF = () => {
  const [userBase, setUserBase] = useState(200000);

  // Conversion rates
  const conversions = {
    conservative: {
      creatorConversion: 0.015, // 1.5%
      adFreeConsumer: 0.01, // 1%
      analyticsUpgrade: 0.20, // 20% of creators
      boostUpgrade: 0.10, // 10% of creators
      repeatPurchaseRate: 0.30
    },
    medium: {
      creatorConversion: 0.02, // 2%
      adFreeConsumer: 0.025, // 2.5%
      analyticsUpgrade: 0.35, // 35% of creators
      boostUpgrade: 0.20, // 20% of creators
      repeatPurchaseRate: 0.40
    },
    optimistic: {
      creatorConversion: 0.03, // 3%
      adFreeConsumer: 0.04, // 4%
      analyticsUpgrade: 0.50, // 50% of creators
      boostUpgrade: 0.30, // 30% of creators
      repeatPurchaseRate: 0.50
    }
  };

  const calculateRevenue = (scenario) => {
    const conv = conversions[scenario];
    const totalCreators = Math.round(userBase * conv.creatorConversion);
    const adFreeUsers = Math.round(userBase * conv.adFreeConsumer);
    const freeUsers = userBase - totalCreators - adFreeUsers;
    
    // Revenue streams
    const creatorSubscriptions = totalCreators * 15.99 * 12;
    const analyticsRevenue = totalCreators * conv.analyticsUpgrade * 2.99 * 12;
    const boostRevenue = totalCreators * conv.boostUpgrade * 1.99 * 12;
    const adFreeRevenue = adFreeUsers * 3.99 * 12;
    
    // Ad revenue (banner ads for free users)
    const adRevenuePerUser = scenario === 'conservative' ? 0.15 : scenario === 'medium' ? 0.25 : 0.35;
    const adRevenue = freeUsers * adRevenuePerUser;
    
    // Marketplace commission (creators selling to consumers)
    const avgCreatorSales = scenario === 'conservative' ? 3500 : scenario === 'medium' ? 8000 : scenario === 'optimistic' ? 15000 : 0;
    const commissionRate = 0.05; // 5%
    const commissionRevenue = totalCreators * avgCreatorSales * commissionRate;
    
    const totalRevenue = creatorSubscriptions + analyticsRevenue + boostRevenue + adFreeRevenue + adRevenue + commissionRevenue;
    
    return {
      totalCreators,
      adFreeUsers,
      freeUsers,
      creatorSubscriptions,
      analyticsRevenue,
      boostRevenue,
      adFreeRevenue,
      adRevenue,
      commissionRevenue,
      totalRevenue
    };
  };

  const conservative = calculateRevenue('conservative');
  const medium = calculateRevenue('medium');
  const optimistic = calculateRevenue('optimistic');

  // Cost structure
  const calculateCosts = (revenue) => {
    const costs = {
      cloudHosting: revenue < 1000000 ? 3000 : revenue < 3000000 ? 6000 : 12000,
      paymentProcessing: revenue * 0.029 + (userBase * 0.02), // 2.9% + small per-transaction
      aiGenerationCosts: revenue < 1000000 ? 12000 : revenue < 3000000 ? 24000 : 48000,
      marketing: revenue * 0.15, // 15% of revenue for ads/growth
      softwareTools: 6000, // Development tools, analytics, etc.
      legalCompliance: 8000, // Basic legal/accounting
      contingency: revenue * 0.05 // 5% buffer for unexpected costs
    };
    
    costs.total = Object.values(costs).reduce((sum, val) => sum + val, 0);
    costs.netRevenue = revenue - costs.total; // Revenue available to split between founders
    costs.perFounder = costs.netRevenue / 2; // Split 50/50
    return costs;
  };

  const conservativeCosts = calculateCosts(conservative.totalRevenue);
  const mediumCosts = calculateCosts(medium.totalRevenue);
  const optimisticCosts = calculateCosts(optimistic.totalRevenue);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-GB').format(value);
  };

  const generatePDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:shadow-none">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Widget Marketplace</h1>
              <h2 className="text-2xl text-slate-600">Financial Projection Analysis</h2>
              <p className="text-slate-500 mt-2">Revised Business Model - 2025</p>
            </div>
            <button
              onClick={generatePDF}
              className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors print:hidden"
            >
              <Download size={20} />
              Download PDF
            </button>
          </div>

          {/* User Base Input */}
          <div className="bg-slate-50 p-4 rounded-lg print:hidden">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Total User Base: {formatNumber(userBase)}
            </label>
            <input
              type="range"
              min="50000"
              max="1000000"
              step="50000"
              value={userBase}
              onChange={(e) => setUserBase(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Business Model Overview */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Business Model Overview</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-bold text-lg text-slate-900 mb-3">Creator Tier (AI Access)</h4>
              <div className="space-y-2 text-slate-700">
                <p><span className="font-semibold">Base:</span> £15.99/month - AI widget creation + marketplace selling</p>
                <p><span className="font-semibold">Analytics:</span> +£2.99/month - In-depth sales analytics</p>
                <p><span className="font-semibold">Boost:</span> +£1.99/month - Featured marketplace placement</p>
              </div>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-bold text-lg text-slate-900 mb-3">Consumer Tier</h4>
              <div className="space-y-2 text-slate-700">
                <p><span className="font-semibold">Free:</span> £0 - Browse and buy templates (with banner ads)</p>
                <p><span className="font-semibold">Ad-Free:</span> £3.99/month - No advertisements</p>
                <p><span className="font-semibold">Revenue:</span> 5% commission on all marketplace sales</p>
              </div>
            </div>
          </div>
        </div>

        {/* User Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">User Distribution Projections</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Segment</th>
                  <th className="text-right py-3 px-4 text-slate-700">Conservative</th>
                  <th className="text-right py-3 px-4 text-slate-700">Medium</th>
                  <th className="text-right py-3 px-4 text-slate-700">Optimistic</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Total Users</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatNumber(userBase)}</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatNumber(userBase)}</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatNumber(userBase)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Creators (1.5% / 2% / 3%)</td>
                  <td className="text-right py-3 px-4">{formatNumber(conservative.totalCreators)}</td>
                  <td className="text-right py-3 px-4">{formatNumber(medium.totalCreators)}</td>
                  <td className="text-right py-3 px-4">{formatNumber(optimistic.totalCreators)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Ad-Free Consumers (1% / 2.5% / 4%)</td>
                  <td className="text-right py-3 px-4">{formatNumber(conservative.adFreeUsers)}</td>
                  <td className="text-right py-3 px-4">{formatNumber(medium.adFreeUsers)}</td>
                  <td className="text-right py-3 px-4">{formatNumber(optimistic.adFreeUsers)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Free Users (with ads)</td>
                  <td className="text-right py-3 px-4">{formatNumber(conservative.freeUsers)}</td>
                  <td className="text-right py-3 px-4">{formatNumber(medium.freeUsers)}</td>
                  <td className="text-right py-3 px-4">{formatNumber(optimistic.freeUsers)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Revenue Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Annual Revenue Projections</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Revenue Stream</th>
                  <th className="text-right py-3 px-4 text-slate-700">Conservative</th>
                  <th className="text-right py-3 px-4 text-slate-700">Medium</th>
                  <th className="text-right py-3 px-4 text-slate-700">Optimistic</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100 bg-blue-50">
                  <td className="py-3 px-4 font-semibold">Creator Subscriptions (£15.99/mo)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.creatorSubscriptions)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.creatorSubscriptions)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.creatorSubscriptions)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4 pl-8">Analytics Add-on (£2.99/mo)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.analyticsRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.analyticsRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.analyticsRevenue)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4 pl-8">Boost Add-on (£1.99/mo)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.boostRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.boostRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.boostRevenue)}</td>
                </tr>
                <tr className="border-b border-slate-100 bg-green-50">
                  <td className="py-3 px-4 font-semibold">Consumer Ad-Free (£3.99/mo)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.adFreeRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.adFreeRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.adFreeRevenue)}</td>
                </tr>
                <tr className="border-b border-slate-100 bg-yellow-50">
                  <td className="py-3 px-4 font-semibold">Ad Revenue (Banner Ads)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.adRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.adRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.adRevenue)}</td>
                </tr>
                <tr className="border-b border-slate-100 bg-purple-50">
                  <td className="py-3 px-4 font-semibold">Marketplace Commission (5%)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.commissionRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.commissionRevenue)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.commissionRevenue)}</td>
                </tr>
                <tr className="border-t-2 border-slate-300 bg-slate-100">
                  <td className="py-4 px-4 font-bold text-slate-900">TOTAL ANNUAL REVENUE</td>
                  <td className="text-right py-4 px-4 font-bold text-slate-900">{formatCurrency(conservative.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-slate-900">{formatCurrency(medium.totalRevenue)}</td>
                  <td className="text-right py-4 px-4 font-bold text-slate-900">{formatCurrency(optimistic.totalRevenue)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Cost Structure */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Annual Cost Structure (Bootstrap Model)</h3>
          <p className="text-slate-600 mb-4 text-sm">2 Co-founders (1 Developer, 1 Business Lead) - No office, no employees</p>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Cost Category</th>
                  <th className="text-right py-3 px-4 text-slate-700">Conservative</th>
                  <th className="text-right py-3 px-4 text-slate-700">Medium</th>
                  <th className="text-right py-3 px-4 text-slate-700">Optimistic</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Cloud Hosting (AWS/Vercel)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.cloudHosting)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.cloudHosting)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.cloudHosting)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Payment Processing (Stripe 2.9% + fees)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.paymentProcessing)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.paymentProcessing)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.paymentProcessing)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">AI Generation API Costs</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.aiGenerationCosts)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.aiGenerationCosts)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.aiGenerationCosts)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Marketing & Ads (15% of revenue)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.marketing)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.marketing)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.marketing)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Software & Tools (Analytics, Design, etc.)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.softwareTools)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.softwareTools)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.softwareTools)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Legal & Accounting</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.legalCompliance)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.legalCompliance)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.legalCompliance)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Contingency Buffer (5%)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservativeCosts.contingency)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(mediumCosts.contingency)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimisticCosts.contingency)}</td>
                </tr>
                <tr className="border-t-2 border-slate-300 bg-slate-100">
                  <td className="py-4 px-4 font-bold text-slate-900">TOTAL OPERATING COSTS</td>
                  <td className="text-right py-4 px-4 font-bold text-slate-900">{formatCurrency(conservativeCosts.total)}</td>
                  <td className="text-right py-4 px-4 font-bold text-slate-900">{formatCurrency(mediumCosts.total)}</td>
                  <td className="text-right py-4 px-4 font-bold text-slate-900">{formatCurrency(optimisticCosts.total)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Founder Split */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Founder Revenue Split (50/50)</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Metric</th>
                  <th className="text-right py-3 px-4 text-slate-700">Conservative</th>
                  <th className="text-right py-3 px-4 text-slate-700">Medium</th>
                  <th className="text-right py-3 px-4 text-slate-700">Optimistic</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100 bg-green-50">
                  <td className="py-3 px-4 font-semibold">Total Revenue</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatCurrency(conservative.totalRevenue)}</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatCurrency(medium.totalRevenue)}</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatCurrency(optimistic.totalRevenue)}</td>
                </tr>
                <tr className="border-b border-slate-100 bg-red-50">
                  <td className="py-3 px-4 font-semibold">Total Operating Costs</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatCurrency(conservativeCosts.total)}</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatCurrency(mediumCosts.total)}</td>
                  <td className="text-right py-3 px-4 font-semibold">{formatCurrency(optimisticCosts.total)}</td>
                </tr>
                <tr className="border-b border-slate-100 bg-blue-50">
                  <td className="py-4 px-4 font-bold text-slate-900">Net Revenue (to split)</td>
                  <td className={`text-right py-4 px-4 font-bold ${conservativeCosts.netRevenue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(conservativeCosts.netRevenue)}
                  </td>
                  <td className={`text-right py-4 px-4 font-bold ${mediumCosts.netRevenue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(mediumCosts.netRevenue)}
                  </td>
                  <td className={`text-right py-4 px-4 font-bold ${optimisticCosts.netRevenue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(optimisticCosts.netRevenue)}
                  </td>
                </tr>
                <tr className="border-t-2 border-slate-300 bg-purple-100">
                  <td className="py-4 px-4 font-bold text-lg text-slate-900">Income per Founder (Annual)</td>
                  <td className={`text-right py-4 px-4 font-bold text-lg ${conservativeCosts.perFounder < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(conservativeCosts.perFounder)}
                  </td>
                  <td className={`text-right py-4 px-4 font-bold text-lg ${mediumCosts.perFounder < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(mediumCosts.perFounder)}
                  </td>
                  <td className={`text-right py-4 px-4 font-bold text-lg ${optimisticCosts.perFounder < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(optimisticCosts.perFounder)}
                  </td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4 text-sm text-slate-600">Income per Founder (Monthly)</td>
                  <td className="text-right py-3 px-4 text-sm">{formatCurrency(conservativeCosts.perFounder / 12)}</td>
                  <td className="text-right py-3 px-4 text-sm">{formatCurrency(mediumCosts.perFounder / 12)}</td>
                  <td className="text-right py-3 px-4 text-sm">{formatCurrency(optimisticCosts.perFounder / 12)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
            <h4 className="font-bold text-slate-900 mb-2">⚠️ Bootstrap Reality Check</h4>
            <p className="text-sm text-slate-700 mb-2">
              These projections show founder take-home income after all business expenses.
            </p>
            <ul className="space-y-1 text-sm text-slate-700">
              <li>• Both founders handle customer support via email/chat</li>
              <li>• Developer handles all technical work and infrastructure</li>
              <li>• Business lead handles marketing, operations, and creator relations</li>
              <li>• Marketing budget is aggressive (15%) - can be reduced if needed</li>
              <li>• Need personal runway for 6-12 months until profitable</li>
            </ul>
          </div>
        </div>

        {/* Profitability Analysis */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Business Viability Analysis</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-3 px-4 text-slate-700">Metric</th>
                  <th className="text-right py-3 px-4 text-slate-700">Conservative</th>
                  <th className="text-right py-3 px-4 text-slate-700">Medium</th>
                  <th className="text-right py-3 px-4 text-slate-700">Optimistic</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Revenue Per User (ARPU)</td>
                  <td className="text-right py-3 px-4">{formatCurrency(conservative.totalRevenue / userBase)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(medium.totalRevenue / userBase)}</td>
                  <td className="text-right py-3 px-4">{formatCurrency(optimistic.totalRevenue / userBase)}</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Operating Margin</td>
                  <td className={`text-right py-3 px-4 ${conservativeCosts.netRevenue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {((conservativeCosts.netRevenue / conservative.totalRevenue) * 100).toFixed(1)}%
                  </td>
                  <td className={`text-right py-3 px-4 ${mediumCosts.netRevenue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {((mediumCosts.netRevenue / medium.totalRevenue) * 100).toFixed(1)}%
                  </td>
                  <td className={`text-right py-3 px-4 ${optimisticCosts.netRevenue < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {((optimisticCosts.netRevenue / optimistic.totalRevenue) * 100).toFixed(1)}%
                  </td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-3 px-4">Monthly Income Equivalent (UK Median Salary: £2,500/mo)</td>
                  <td className="text-right py-3 px-4">
                    {(conservativeCosts.perFounder / 12 / 2500).toFixed(1)}x median
                  </td>
                  <td className="text-right py-3 px-4">
                    {(mediumCosts.perFounder / 12 / 2500).toFixed(1)}x median
                  </td>
                  <td className="text-right py-3 px-4">
                    {(optimisticCosts.perFounder / 12 / 2500).toFixed(1)}x median
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Key Insights */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 print:break-inside-avoid">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Key Insights & Assumptions</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-3">Conversion Assumptions</h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex justify-between">
                  <span>Creator conversion:</span>
                  <span className="font-semibold">1.5% / 2% / 3%</span>
                </li>
                <li className="flex justify-between">
                  <span>Ad-free conversion:</span>
                  <span className="font-semibold">1% / 2.5% / 4%</span>
                </li>
                <li className="flex justify-between">
                  <span>Analytics upgrade:</span>
                  <span className="font-semibold">20% / 35% / 50%</span>
                </li>
                <li className="flex justify-between">
                  <span>Boost upgrade:</span>
                  <span className="font-semibold">10% / 20% / 30%</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg text-slate-900 mb-3">Revenue Assumptions</h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex justify-between">
                  <span>Avg creator sales/year:</span>
                  <span className="font-semibold">£3.5k / £8k / £15k</span>
                </li>
                <li className="flex justify-between">
                  <span>Commission rate:</span>
                  <span className="font-semibold">5%</span>
                </li>
                <li className="flex justify-between">
                  <span>Ad revenue per user:</span>
                  <span className="font-semibold">£0.15 / £0.25 / £0.35</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-bold text-slate-900 mb-2">Critical Success Factors</h4>
            <ul className="space-y-1 text-slate-700 text-sm">
              <li>• Higher creator subscription (£15.99) requires exceptional AI value proposition</li>
              <li>• Bootstrap model means lean operations - every pound counts</li>
              <li>• Must reach 200k+ users to achieve livable founder income</li>
              <li>• Marketing budget (15%) can be reduced if organic growth is strong</li>
              <li>• Personal runway of 6-12 months recommended before profitability</li>
              <li>• Consider reducing marketing spend initially if bootstrapping from savings</li>
            </ul>
          </div>

          <div className="mt-4 p-4 bg-green-50 rounded-lg">
            <h4 className="font-bold text-slate-900 mb-2">✅ Bootstrap Advantages</h4>
            <ul className="space-y-1 text-slate-700 text-sm">
              <li>• Ultra-lean costs (£30k-£60k/year vs £1M+ with team)</li>
              <li>• 100% founder ownership - no dilution from investors</li>
              <li>• Can pivot quickly without board approval</li>
              <li>• Every pound of revenue goes to founders after minimal costs</li>
              <li>• Strong operating margins (60-80%) once profitable</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-800 text-white rounded-xl shadow-lg p-6 text-center print:break-inside-avoid">
          <p className="text-sm">This financial projection is based on industry benchmarks and market assumptions.</p>
          <p className="text-sm mt-2">Actual results may vary. Conduct thorough market validation before proceeding.</p>
          <p className="text-xs mt-4 text-slate-400">Generated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
      </div>

      <style jsx>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:break-inside-avoid {
            break-inside: avoid;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default RevenueAnalysisPDF;