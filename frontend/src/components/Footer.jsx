import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-stone-300 py-12 border-t border-emerald-900 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <span className="font-extrabold text-xl text-white tracking-tight">
              Restaurant Table <span className="text-brand-400">Reservation</span> and Order Management System
            </span>
            <p className="mt-3 text-sm text-stone-400 max-w-sm">
              Restaurant Table Reservation and Order Management System, a DBMS capstone project for B.Tech Computer Science & Engineering. Built with React, Node.js, Express, and MySQL 8.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-stone-400">
              <span className="bg-emerald-900 px-2.5 py-1 rounded-md border border-emerald-800">MySQL InnoDB</span>
              <span className="bg-emerald-900 px-2.5 py-1 rounded-md border border-emerald-800">ACID Transactions</span>
              <span className="bg-emerald-900 px-2.5 py-1 rounded-md border border-emerald-800">3NF Normalized</span>
              <span className="bg-emerald-900 px-2.5 py-1 rounded-md border border-emerald-800">Triggers & Views</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">Database Deliverables</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>schema.sql & seed.sql</li>
              <li>23+ Advanced SQL Queries</li>
              <li>ER Diagram & Data Dictionary</li>
              <li>Historical Price Snapshots</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">Demo Credentials</h4>
            <div className="text-xs space-y-1.5 text-stone-400 bg-emerald-900/80 p-3 rounded-lg border border-emerald-800">
              <div><strong className="text-stone-200">Admin:</strong> admin@foodexpress.com</div>
              <div><strong className="text-stone-200">Customer:</strong> john.doe@example.com</div>
              <div><strong className="text-stone-200">Password:</strong> Password123!</div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-emerald-900 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500">
          <p>© 2026 Restaurant Table Reservation and Order Management System. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Team: Prachi · Shraddha · Lalit</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

