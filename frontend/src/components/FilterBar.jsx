import React from 'react';
import { Filter, ArrowUpDown } from 'lucide-react';

const FilterBar = ({ statusFilter, onStatusChange, sortBy, onSortChange }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label" htmlFor="status-filter">
          <Filter size={16} /> Status
        </label>
        <div className="select-wrapper">
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label" htmlFor="sort-filter">
          <ArrowUpDown size={16} /> Sort
        </label>
        <div className="select-wrapper">
          <select
            id="sort-filter"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="createdAt">Date Created</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
